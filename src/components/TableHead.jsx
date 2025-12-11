import React, { createElement } from "react";
import Input from "./Input";

export default function TableHead({ column }) {
    return (
        <thead>
            <tr style={{ outline: "1px solid black" }}>
                {Array.from({ length: column }).map((_, index) => (
                    <th key={index} >
                        <Input type="text"/>
                    </th>
                ))}
            </tr>
        </thead>
    );
}
