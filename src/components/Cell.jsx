import React, { createElement } from "react";
import Input from "./Input";

export default function Cell({ index }) {
    return (
        <td style={{ outline: "1px solid black" }}>
            <Input type="text" />
        </td>
    );
}
