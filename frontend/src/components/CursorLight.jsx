import { useEffect, useState } from "react";

export default function CursorLight() {
    const [position, setPosition] = useState({ x: -500, y: -500 });

    useEffect(() => {
        const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

        if (isTouchDevice) return;

        const handleMouseMove = (event) => {
            setPosition({
                x: event.clientX,
                y: event.clientY,
            });
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <div
            className="cursor-light"
            style={{
                left: position.x,
                top: position.y,
            }}
        />
    );
}