import { useKeyStyle } from "@/stores/key_style";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState, useCallback } from "react";

interface MouseMagnifierProps {
    isActive: boolean;
    baseSize: number;
}

export const MouseMagnifier = ({ isActive, baseSize }: MouseMagnifierProps) => {
    const style = useKeyStyle(state => state.mouse);
    const animationDuration = useKeyStyle(state => state.appearance.animationDuration);

    // Safely access magnifier settings with defaults
    const magnifierRingScale = style.magnifierRingScale ?? 2;
    const magnifierEnabled = style.magnifierEnabled ?? false;
    const magnifierGlowEnabled = style.magnifierGlowEnabled ?? true;
    const magnifierGlowRadius = style.magnifierGlowRadius ?? 0.05;

    const magnifiedSize = baseSize * magnifierRingScale;

    return (
        <AnimatePresence>
            {isActive && magnifierEnabled && (
                <motion.div
                    className="absolute top-0 left-0 pointer-events-none"
                    style={{
                        width: magnifiedSize,
                        height: magnifiedSize,
                        marginLeft: -magnifiedSize / 2,
                        marginTop: -magnifiedSize / 2,
                        left: "50%",
                        top: "50%",
                    }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{
                        duration: animationDuration,
                        ease: "easeOut",
                    }}
                >
                    {/* 
                        Hollow Magnifier Ring
                        The interior is transparent to show the actual screen content underneath
                    */}
                    <div
                        className="relative w-full h-full rounded-full"
                        style={{
                            // Outer border
                            boxShadow: `0 0 0 ${style.borderWidth}px ${style.color}`,
                            // Inner border (inset) to complete the ring
                            border: `${style.borderWidth}px solid ${style.color}`,
                            backgroundColor: "transparent",
                        }}
                    />

                    {/* Outer Ring Glow Effect - Optional */}
                    {magnifierGlowEnabled && (
                        <div
                            className="absolute inset-0 rounded-full pointer-events-none"
                            style={{
                                boxShadow: `0 0 ${magnifiedSize * magnifierGlowRadius}px ${magnifiedSize * magnifierGlowRadius * 0.5}px ${style.color}60`,
                            }}
                        />
                    )}
                </motion.div>
            )}
        </AnimatePresence>
    );
};

// Hook to manage magnifier state
export const useMagnifier = () => {
    const [isMagnifierActive, setIsMagnifierActive] = useState(false);
    const magnifierTimerRef = useRef<NodeJS.Timeout | null>(null);
    const activeButtonRef = useRef<string | null>(null);

    // Get magnifier settings
    const magnifierEnabled = useKeyStyle(state => state.mouse.magnifierEnabled ?? false);
    const magnifierButtons = useKeyStyle(state => state.mouse.magnifierButtons ?? { left: true, middle: true, right: true });
    const magnifierTriggerTime = useKeyStyle(state => state.mouse.magnifierTriggerTime ?? 1);

    const startMagnifierTimer = useCallback((button: string) => {
        const buttonMap: Record<string, boolean> = {
            "Left": magnifierButtons.left,
            "Middle": magnifierButtons.middle,
            "Right": magnifierButtons.right,
        };

        if (!magnifierEnabled || !buttonMap[button]) {
            return;
        }

        activeButtonRef.current = button;

        // Start timer to activate magnifier after hold duration
        magnifierTimerRef.current = setTimeout(() => {
            setIsMagnifierActive(true);
        }, magnifierTriggerTime * 1000);
    }, [magnifierEnabled, magnifierButtons, magnifierTriggerTime]);

    const stopMagnifierTimer = useCallback(() => {
        // Always clear the timer
        if (magnifierTimerRef.current) {
            clearTimeout(magnifierTimerRef.current);
            magnifierTimerRef.current = null;
        }
        // Always deactivate magnifier when button is released
        activeButtonRef.current = null;
        setIsMagnifierActive(false);
    }, []);

    useEffect(() => {
        return () => {
            if (magnifierTimerRef.current) {
                clearTimeout(magnifierTimerRef.current);
            }
        };
    }, []);

    return {
        isMagnifierActive,
        startMagnifierTimer,
        stopMagnifierTimer,
    };
};
