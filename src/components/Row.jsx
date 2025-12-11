import React, { createElement } from "react";
import Cell from "./Cell";
import Input from "./Input";

export default function Row({ num }) {
    return (
        <tr style={{ outline: "1px solid black" }}>
            <Input type="text" />
            {Array.from({ length: num }).map((_, index) => (
                <Cell key={index} index={index} style={{ outline: "1px solid black" }} />
            ))}
        </tr>
    );
}
