import React, { createElement } from "react";
export default function Input({ type, label = "", value = "", width = "100%", onChange }) {
    return (
        <div style={{ width: width }}>
            <label>{label}</label>
            <input
                type={type}
                value={value}
                onChange={e => onChange(parseInt(e.target.value, 10) || 0)}
                style={{ width: width, border: "none", backgroundColor: "white" }}
            />
        </div>
    );
}
