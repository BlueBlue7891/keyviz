import { ColorInput } from "@/components/ui/color-picker";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGrid, ItemTitle } from "@/components/ui/item";
import { Label } from "@/components/ui/label";
import { NumberInput } from "@/components/ui/number-input";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useKeyEvent } from "@/stores/key_event";
import { useKeyStyle } from '@/stores/key_style';
import { ArrowExpand02Icon, BorderAll01Icon, Cursor01Icon, CursorCircleSelection01Icon, CursorEdit01Icon, CursorMagicSelection03FreeIcons, Drag03Icon, EyeIcon, KeyboardIcon, Link02Icon, MouseLeftClick05Icon, PaintBoardIcon, Unlink02Icon, SearchVisualIcon, Mouse02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { NumberScrubber } from "../ui/number-input-scrub";
import { useState } from "react";
import { Toggle } from "../ui/toggle";


export const MouseSettings = () => {
    const mouse = useKeyStyle(state => state.mouse);
    const setMouseStyle = useKeyStyle(state => state.setMouse);

    const dragThreshold = useKeyEvent(state => state.dragThreshold);
    const setDragThreshold = useKeyEvent(state => state.setDragThreshold);

    const showMouseEvents = useKeyEvent(state => state.showMouseEvents);
    const setShowMouseEvents = useKeyEvent(state => state.setShowMouseEvents);

    const [offsetLinked, setOffsetLinked] = useState(true);

    // Provide defaults for magnifier settings to handle old data
    const magnifierEnabled = mouse.magnifierEnabled ?? false;
    const magnifierButtons = mouse.magnifierButtons ?? { left: true, middle: true, right: true };
    const magnifierTriggerTime = mouse.magnifierTriggerTime ?? 1;
    const magnifierRingScale = mouse.magnifierRingScale ?? 2;
    const magnifierContentScale = mouse.magnifierContentScale ?? 1.5;
    const magnifierGlowEnabled = mouse.magnifierGlowEnabled ?? true;
    const magnifierGlowRadius = mouse.magnifierGlowRadius ?? 0.05;

    return <div className="flex flex-col gap-y-4 p-6">
        <h1 className="text-xl font-semibold">Mouse</h1>

        <h2 className="text-sm text-muted-foreground font-medium">Cursor Highlight</h2>
        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={CursorMagicSelection03FreeIcons} size="1em" /> Show Clicks
                </ItemTitle>
                <ItemDescription>
                    Animate a ring upon mouse press
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <Switch
                    checked={mouse.showClicks}
                    onCheckedChange={(showClicks) => setMouseStyle({ showClicks })}
                />
            </ItemActions>
        </Item>

        <ItemGrid>
            <Item variant="muted">
                <ItemContent>
                    <ItemTitle>
                        <HugeiconsIcon icon={CursorCircleSelection01Icon} size="1em" /> Size
                    </ItemTitle>
                </ItemContent>
                <ItemActions>
                    <NumberInput
                        step={10}
                        className="w-32 h-8"
                        value={mouse.size}
                        onChange={(size) => setMouseStyle({ size })}
                    />
                </ItemActions>
            </Item>

            <Item variant="muted">
                <ItemContent>
                    <ItemTitle>
                        <HugeiconsIcon icon={BorderAll01Icon} size="1em" /> Border Width
                    </ItemTitle>
                </ItemContent>
                <ItemActions>
                    <NumberScrubber
                        step={1}
                        min={0}
                        max={mouse.size / 2}
                        value={mouse.borderWidth}
                        onChange={(borderWidth) => setMouseStyle({ borderWidth })}
                        className="w-18"
                    />
                </ItemActions>
            </Item>

            <Item variant="muted">
                <ItemContent>
                    <ItemTitle>
                        <HugeiconsIcon icon={PaintBoardIcon} size="1em" /> Color
                    </ItemTitle>
                </ItemContent>
                <ItemActions>
                    <ColorInput
                        className="w-32"
                        value={mouse.color}
                        onChange={(color) => setMouseStyle({ color })}
                        disabled={!mouse.showClicks}
                    />
                </ItemActions>
            </Item>
        </ItemGrid>

        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={Cursor01Icon} size="1em" /> Always Highlight
                </ItemTitle>
                <ItemDescription>
                    Permanently show the ring around the cursor
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <Switch
                    checked={mouse.keepHighlight}
                    onCheckedChange={(keepHighlight) => setMouseStyle({ keepHighlight })}
                    disabled={!mouse.showClicks}
                />
            </ItemActions>
        </Item>

        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={BorderAll01Icon} size="1em" /> Border Scale
                </ItemTitle>
                <ItemDescription>
                    Scale the border width on click
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <NumberScrubber
                    step={0.1}
                    min={1}
                    max={25}
                    value={mouse.borderScale}
                    onChange={(borderScale) => setMouseStyle({ borderScale })}
                    className="w-18"
                    disabled={!mouse.showClicks}
                />
            </ItemActions>
        </Item>

        <h2 className="text-sm text-muted-foreground font-medium mt-2">Button Indicator</h2>
        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={MouseLeftClick05Icon} size="1em" /> Show Indicator
                </ItemTitle>
                <ItemDescription>
                    Display button and scroll icons next to the cursor
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <Switch
                    checked={mouse.showIndicator}
                    onCheckedChange={(showIndicator) => setMouseStyle({ showIndicator })}
                />
            </ItemActions>
        </Item>

        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={EyeIcon} size="1em" /> Always Show
                </ItemTitle>
                <ItemDescription>
                    Always display the indicator, even without mouse activity
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <Switch
                    checked={mouse.alwaysShowIndicator}
                    onCheckedChange={(alwaysShowIndicator) => setMouseStyle({ alwaysShowIndicator })}
                    disabled={!mouse.showIndicator}
                />
            </ItemActions>
        </Item>

        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={CursorEdit01Icon} size="1em" /> Size
                </ItemTitle>
            </ItemContent>
            <ItemActions>
                <NumberInput
                    className="w-32 h-8"
                    value={mouse.indicatorSize}
                    onChange={(indicatorSize) => setMouseStyle({ indicatorSize })}
                />
            </ItemActions>
        </Item>

        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={BorderAll01Icon} size="1em" /> Radius
                </ItemTitle>
                <ItemDescription>
                    Corner roundness of the indicator background
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <div
                    className="w-5 h-5 border-2 border-primary/50 bg-background"
                    style={{ borderTopLeftRadius: `${mouse.indicatorRadius * 100}%` }}
                />
                <Slider
                    min={0}
                    max={0.5}
                    step={0.01}
                    value={[mouse.indicatorRadius]}
                    onValueChange={(value) => setMouseStyle({ indicatorRadius: value[0] })}
                    className="w-40 h-8 mx-2"
                    disabled={!mouse.showIndicator}
                />
                <Label className="w-[4ch] font-mono text-right">{(mouse.indicatorRadius * 100).toFixed(0)}%</Label>
            </ItemActions>
        </Item>

        <ItemGrid>
            <Item variant="muted">
                <ItemContent>
                    <ItemTitle>
                        <HugeiconsIcon icon={PaintBoardIcon} size="1em" /> Outline
                    </ItemTitle>
                </ItemContent>
                <ItemActions>
                    <ColorInput
                        className="w-32"
                        value={mouse.indicatorStrokeColor}
                        onChange={(indicatorStrokeColor) => setMouseStyle({ indicatorStrokeColor })}
                        disabled={!mouse.showIndicator}
                    />
                </ItemActions>
            </Item>
            <Item variant="muted">
                <ItemContent>
                    <ItemTitle>
                        <HugeiconsIcon icon={PaintBoardIcon} size="1em" /> Highlight
                    </ItemTitle>
                </ItemContent>
                <ItemActions>
                    <ColorInput
                        className="w-32"
                        value={mouse.indicatorHighlightColor}
                        onChange={(indicatorHighlightColor) => setMouseStyle({ indicatorHighlightColor })}
                        disabled={!mouse.showIndicator}
                    />
                </ItemActions>
            </Item>
            <Item variant="muted">
                <ItemContent>
                    <ItemTitle>
                        <HugeiconsIcon icon={PaintBoardIcon} size="1em" /> Background
                    </ItemTitle>
                </ItemContent>
                <ItemActions>
                    <ColorInput
                        className="w-32"
                        value={mouse.indicatorColor}
                        onChange={(indicatorColor) => setMouseStyle({ indicatorColor })}
                        disabled={!mouse.showIndicator}
                    />
                </ItemActions>
            </Item>
        </ItemGrid>

        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={ArrowExpand02Icon} size="1em" /> Offset
                </ItemTitle>
                <ItemDescription>
                    Space from the cursor to the indicator
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <NumberScrubber
                    value={mouse.indicatorOffsetX}
                    onChange={offsetLinked ? (indicatorOffsetX => { setMouseStyle({ indicatorOffsetX }); setMouseStyle({ indicatorOffsetY: indicatorOffsetX }); }) : (indicatorOffsetX => setMouseStyle({ indicatorOffsetX }))}
                    step={1}
                    icon={<span className="ml-0.5 text-xs font-medium">X</span>}
                    className="w-18"
                />
                <Toggle
                    variant="default"
                    pressed={offsetLinked}
                    onPressedChange={(pressed) => {
                        setOffsetLinked(pressed);
                        if (pressed) {
                            setMouseStyle({ indicatorOffsetY: mouse.indicatorOffsetX });
                        }
                    }}
                    aria-label="Offset linked"
                >
                    <HugeiconsIcon icon={offsetLinked ? Link02Icon : Unlink02Icon} size="1em" />
                </Toggle>
                <NumberScrubber
                    value={mouse.indicatorOffsetY}
                    onChange={(indicatorOffsetY) => setMouseStyle({ indicatorOffsetY })}
                    step={1}
                    icon={<span className="ml-0.5 text-xs font-medium">Y</span>}
                    className="w-18"
                    disabled={offsetLinked}
                />
            </ItemActions>
        </Item>

        <h2 className="text-sm text-muted-foreground font-medium mt-2">Magnifier</h2>
        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={SearchVisualIcon} size="1em" /> Enable Magnifier
                </ItemTitle>
                <ItemDescription>
                    Hold mouse button to activate magnifier effect
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <Switch
                    checked={magnifierEnabled}
                    onCheckedChange={(value) => setMouseStyle({ magnifierEnabled: value })}
                />
            </ItemActions>
        </Item>

        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={Mouse02Icon} size="1em" /> Active Buttons
                </ItemTitle>
                <ItemDescription>
                    Which mouse buttons trigger the magnifier
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <Toggle
                    variant="default"
                    pressed={magnifierButtons.left}
                    onPressedChange={(pressed) => setMouseStyle({ magnifierButtons: { ...magnifierButtons, left: pressed } })}
                    aria-label="Left button"
                    disabled={!magnifierEnabled}
                >
                    <span className="text-xs font-medium">L</span>
                </Toggle>
                <Toggle
                    variant="default"
                    pressed={magnifierButtons.middle}
                    onPressedChange={(pressed) => setMouseStyle({ magnifierButtons: { ...magnifierButtons, middle: pressed } })}
                    aria-label="Middle button"
                    disabled={!magnifierEnabled}
                >
                    <span className="text-xs font-medium">M</span>
                </Toggle>
                <Toggle
                    variant="default"
                    pressed={magnifierButtons.right}
                    onPressedChange={(pressed) => setMouseStyle({ magnifierButtons: { ...magnifierButtons, right: pressed } })}
                    aria-label="Right button"
                    disabled={!magnifierEnabled}
                >
                    <span className="text-xs font-medium">R</span>
                </Toggle>
            </ItemActions>
        </Item>

        <ItemGrid>
            <Item variant="muted">
                <ItemContent>
                    <ItemTitle>
                        <HugeiconsIcon icon={CursorCircleSelection01Icon} size="1em" /> Trigger Time
                    </ItemTitle>
                    <ItemDescription>
                        Seconds to hold before activating
                    </ItemDescription>
                </ItemContent>
                <ItemActions>
                    <NumberScrubber
                        step={0.1}
                        min={0.1}
                        max={5}
                        value={magnifierTriggerTime}
                        onChange={(value) => setMouseStyle({ magnifierTriggerTime: value })}
                        className="w-20"
                        disabled={!magnifierEnabled}
                        icon={<span className="ml-0.5 text-xs font-medium">s</span>}
                    />
                </ItemActions>
            </Item>

            <Item variant="muted">
                <ItemContent>
                    <ItemTitle>
                        <HugeiconsIcon icon={ArrowExpand02Icon} size="1em" /> Ring Scale
                    </ItemTitle>
                    <ItemDescription>
                        Size multiplier for magnified ring
                    </ItemDescription>
                </ItemContent>
                <ItemActions>
                    <NumberScrubber
                        step={0.1}
                        min={1}
                        max={5}
                        value={magnifierRingScale}
                        onChange={(value) => setMouseStyle({ magnifierRingScale: value })}
                        className="w-18"
                        disabled={!magnifierEnabled}
                        icon={<span className="ml-0.5 text-xs font-medium">x</span>}
                    />
                </ItemActions>
            </Item>

            <Item variant="muted">
                <ItemContent>
                    <ItemTitle>
                        <HugeiconsIcon icon={CursorMagicSelection03FreeIcons} size="1em" /> Content Scale
                    </ItemTitle>
                    <ItemDescription>
                        Zoom level inside the magnifier
                    </ItemDescription>
                </ItemContent>
                <ItemActions>
                    <NumberScrubber
                        step={0.1}
                        min={1}
                        max={5}
                        value={magnifierContentScale}
                        onChange={(value) => setMouseStyle({ magnifierContentScale: value })}
                        className="w-18"
                        disabled={!magnifierEnabled}
                        icon={<span className="ml-0.5 text-xs font-medium">x</span>}
                    />
                </ItemActions>
            </Item>
        </ItemGrid>

        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={CursorMagicSelection03FreeIcons} size="1em" /> Glow Effect
                </ItemTitle>
                <ItemDescription>
                    Show glowing aura around the magnifier
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <Switch
                    checked={magnifierGlowEnabled}
                    onCheckedChange={(value) => setMouseStyle({ magnifierGlowEnabled: value })}
                    disabled={!magnifierEnabled}
                />
            </ItemActions>
        </Item>

        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={ArrowExpand02Icon} size="1em" /> Glow Radius
                </ItemTitle>
                <ItemDescription>
                    Size of the glow effect around magnifier
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <div
                    className="w-5 h-5 rounded-full mr-2"
                    style={{ 
                        boxShadow: `0 0 ${magnifierGlowRadius * 20}px ${magnifierGlowRadius * 10}px currentColor`,
                        opacity: magnifierGlowEnabled ? 1 : 0.3 
                    }}
                />
                <Slider
                    min={0.01}
                    max={0.5}
                    step={0.01}
                    value={[magnifierGlowRadius]}
                    onValueChange={(value) => setMouseStyle({ magnifierGlowRadius: value[0] })}
                    className="w-40 h-8 mx-2"
                    disabled={!magnifierEnabled || !magnifierGlowEnabled}
                />
                <Label className="w-[4ch] font-mono text-right">{(magnifierGlowRadius * 100).toFixed(0)}%</Label>
            </ItemActions>
        </Item>

        <h2 className="text-sm text-muted-foreground font-medium mt-2">Event</h2>
        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={Drag03Icon} size="1em" /> Drag Threshold
                </ItemTitle>
                <ItemDescription>
                    Minimum distance in pixels to show Drag event
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <NumberInput
                    className="w-32 h-8"
                    value={dragThreshold}
                    onChange={setDragThreshold}
                />
            </ItemActions>
        </Item>

        <Item variant="muted">
            <ItemContent>
                <ItemTitle>
                    <HugeiconsIcon icon={KeyboardIcon} size="1em" /> Mouse Events
                </ItemTitle>
                <ItemDescription>
                    Visualize mouse events like click, drag, etc. <br /> along with key events
                </ItemDescription>
            </ItemContent>
            <ItemActions>
                <Switch
                    checked={showMouseEvents}
                    onCheckedChange={(checked) => setShowMouseEvents(checked)}
                />
            </ItemActions>
        </Item>
    </div>;
}