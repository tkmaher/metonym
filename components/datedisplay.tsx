"use client";

export default function DateDisplay() {
    const dateInCst = new Date().toLocaleString("en-US", { timeZone: "America/Chicago", dateStyle: "short" });

    return (
        <div className="date">{dateInCst}</div>
    )
}