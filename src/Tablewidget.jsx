import React, { createElement } from "react";

import "./ui/Tablewidget.css";
import Table from "./components/Table";

export function Tablewidget({ column, row }) {
    return (
            <Table column={column} row={row} />;
    );
}
