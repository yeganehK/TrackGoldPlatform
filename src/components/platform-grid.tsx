"use client";

import { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-community";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

import type { Platform } from "@/data/platforms";

const defaultColDef: ColDef = {
  flex: 1,
  minWidth: 140,
  sortable: true,
  filter: true,
};

export function PlatformGrid({ data }: { data: Platform[] }) {
  const columnDefs = useMemo<ColDef[]>(
    () => [
      { field: "name", headerName: "پلتفرم" },
      { field: "price", headerName: "قیمت لحظه‌ای" },
      { field: "change", headerName: "تغییر روزانه" },
      { field: "spread", headerName: "اسپرد" },
      { field: "rating", headerName: "امتیاز کاربران" },
      { field: "updatedAt", headerName: "آخرین بروزرسانی" },
    ],
    []
  );

  return (
    <div className="table-wrapper">
      <div className="ag-theme-alpine" style={{ height: 360, width: "100%" }}>
        <AgGridReact
          rowData={data}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          pagination
          paginationPageSize={5}
          suppressPaginationPanel={true}
          domLayout="autoHeight"
        />
      </div>
    </div>
  );
}
