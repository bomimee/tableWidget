import React, { createElement } from "react";
import Row from "./Row";

export default function TableBody({ row }) {
    const num = row - 1;
    return (
        <tbody>
            {Array.from({ length: row }).map((_, index) => (
                <Row key={index} num={num} />
            ))}
        </tbody>
    );
}
