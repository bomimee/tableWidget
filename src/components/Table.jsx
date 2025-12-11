import React, { createElement, useState } from "react";
import TableHead from "./TableHead";
import TableBody from "./TableBody";
import Input from "./Input";

export default function Table({ column, row }) {
    const [numCol, setNumCol] = useState(column); // 초기 column 값
    const [numRow, setNumRow] = useState(row); // 초기 row 값

    return (
        <div>
            {/* 테이블 생성 */}
            <table style={{ outline: "1px solid black", marginBottom: "16px" }}>
                <TableHead column={numCol} />
                <TableBody row={numRow} column={numCol} />
            </table>

            {/* Input 컴포넌트를 사용하여 column과 row 값을 업데이트 */}
            <Input
                width="150px"
                type="number"
                label="Number of Columns"
                value={numCol}
                onChange={setNumCol} // column 값을 업데이트
            />
            <Input
                width="150px"
                type="number"
                label="Number of Rows"
                value={numRow}
                onChange={setNumRow} // row 값을 업데이트
            />
        </div>
    );
}
