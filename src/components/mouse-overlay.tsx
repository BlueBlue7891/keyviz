import { easeInOutExpo } from "@/lib/utils";
import { useKeyEvent } from "@/stores/key_event";
import { useKeyStyle } from "@/stores/key_style";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { MouseIndicator } from "./mouse-indicator";
import { MouseMagnifier } from "./mouse-magnifier";

const MIN_CLICK_DISPLAY_MS = 200;

export const MouseOverlay = () => {
    const wheel = useKeyEvent(state => state.mouse.wheel);
    const pressedMouseButton = useKeyEvent(state => state.pressedMouseButton);
    const style = useKeyStyle(state => state.mouse);
    const animationDuration = useKeyStyle(state => state.appearance.animationDuration);

    const [show, setShow] = useState(false);
    const [isMagnifierActive, setIsMagnifierActive] = useState(false);

    const positionRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const pressTimestampRef = useRef<number | null>(null);
    const magnifierTimerRef = useRef<NodeJS.Timeout | null>(null);
    const lastButtonRef = useRef<string | null>(null);

    // Safely get magnifier settings
    const magnifierEnabled = style.magnifierEnabled ?? false;
    const magnifierRingScale = style.magnifierRingScale ?? 2;
    const magnifierButtons = style.magnifierButtons ?? { left: true, middle: true, right: true };
    const magnifierTriggerTime = style.magnifierTriggerTime ?? 1;

    // Handle mouse button press/release and magnifier logic
    useEffect(() => {
        if (pressedMouseButton) {
            // Mouse button pressed
            lastButtonRef.current = pressedMouseButton;
            setShow(true);
            pressTimestampRef.current = Date.now();
            
            // Clear any pending hide timeout
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }
            
            // Check if this button should trigger magnifier
            const buttonMap: Record<string, boolean> = {
                "Left": magnifierButtons.left,
                "Middle": magnifierButtons.middle,
                "Right": magnifierButtons.right,
            };
            
            // Start magnifier timer if enabled and button is allowed
            if (magnifierEnabled && buttonMap[pressedMouseButton]) {
                // Clear any existing magnifier timer first
                if (magnifierTimerRef.current) {
                    clearTimeout(magnifierTimerRef.current);
                }
                
                magnifierTimerRef.current = setTimeout(() => {
                    setIsMagnifierActive(true);
                }, magnifierTriggerTime * 1000);
            }
        } else {
            // Mouse button released - ALWAYS clear magnifier timer and hide magnifier
            if (magnifierTimerRef.current) {
                clearTimeout(magnifierTimerRef.current);
                magnifierTimerRef.current = null;
            }
            setIsMagnifierActive(false);
            lastButtonRef.current = null;
            
            // Handle click highlight hide logic
            if (show && pressTimestampRef.current) {
                const elapsed = Date.now() - pressTimestampRef.current;
                
                if (elapsed >= MIN_CLICK_DISPLAY_MS) {
                    setShow(false);
                    pressTimestampRef.current = null;
                } else {
                    timeoutRef.current = setTimeout(() => {
                        setShow(false);
                        pressTimestampRef.current = null;
                        timeoutRef.current = null;
                    }, MIN_CLICK_DISPLAY_MS - elapsed);
                }
            }
        }

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
            if (magnifierTimerRef.current) {
                clearTimeout(magnifierTimerRef.current);
            }
        };
    }, [pressedMouseButton]); // Only depend on pressedMouseButton

    // Subscribe to mouse movement without re-rendering React
    useEffect(() => {
        if (!positionRef.current) return;

        const devicePixelRatio = window.devicePixelRatio || 1;

        const unsubscribe = useKeyEvent.subscribe((state) => {
            const { x, y } = state.mouse;

            if (!style.keepHighlight && !state.pressedMouseButton && !style.showIndicator) {
                return;
            }

            positionRef.current!.style.transform =
                `translate3d(${x / devicePixelRatio}px, ${y / devicePixelRatio}px, 0) translate(-50%, -50%)`;
        });

        return () => unsubscribe();
    }, [style.showClicks, style.keepHighlight, style.showIndicator]);

    // Logic to determine if we should render anything at all to keep DOM light
    const shouldRender = style.showClicks || style.keepHighlight || style.showIndicator || magnifierEnabled;
    if (!shouldRender) return null;

    const isVisible = show || style.keepHighlight;
    const indicatorVisible = style.alwaysShowIndicator || wheel !== 0 || pressedMouseButton;

    // Calculate sizes based on magnifier state
    const currentSize = isMagnifierActive ? style.size * magnifierRingScale : style.size;

    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
            <div
                ref={positionRef}
                className="absolute top-0 left-0 will-change-transform"
                style={{
                    width: currentSize,
                    height: currentSize,
                }}
            >
                {/* Regular click highlight ring - hidden when magnifier is active */}
                {style.showClicks && !isMagnifierActive && (
                    <motion.div
                        className="w-full h-full"
                        initial={false}
                        animate={{
                            opacity: isVisible ? 1 : 0,
                            scale: show ? 0.5 : 1.0,
                            borderWidth: show ? style.borderWidth * style.borderScale : style.borderWidth,
                        }}
                        style={{
                            borderColor: style.color,
                            borderStyle: "solid",
                            borderRadius: "50%",
                        }}
                        transition={{
                            duration: animationDuration,
                            ease: easeInOutExpo,
                        }}
                    />
                )}

                {/* Magnifier Effect */}
                <MouseMagnifier isActive={isMagnifierActive} baseSize={style.size} />

                {style.showIndicator &&
                    <motion.div
                        className="absolute left-1/2 top-1/2"
                        animate={{ opacity: indicatorVisible ? 1 : 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <MouseIndicator />
                    </motion.div>
                }
            </div>
        </div>
    );
};
