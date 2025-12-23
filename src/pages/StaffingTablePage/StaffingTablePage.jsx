import React, { useEffect, useMemo, useState } from "react";
import PageTitle from "../../components/PageTitle/PageTitle";
import styles from "./StaffingTablePage.module.scss";
import { useDispatch, useSelector } from "react-redux";
import { getTableData } from "../../utils/api/actions/staffingTable";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { FilterModuleStaffingTable } from "../../modules/FilterModuleStaffingTable/FilterModuleStaffingTable";
import { useMediaQuery } from "react-responsive";

const pad2 = (n) => String(n).padStart(2, "0");

const toISODate = (d) => {
  if (!d || !(d instanceof Date) || isNaN(d.getTime())) return "";
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
};

const getMonthBounds = (date = new Date()) => {
  const y = date.getFullYear();
  const m = date.getMonth();
  const start = new Date(y, m, 1);
  const end = new Date(y, m + 1, 0);
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);
  return { start, end };
};

const buildDaysInRange = (start, end) => {
  const days = [];
  const cur = new Date(start);
  cur.setHours(0, 0, 0, 0);

  const last = new Date(end);
  last.setHours(0, 0, 0, 0);

  const fmt = new Intl.DateTimeFormat("ru-RU", {
    day: "2-digit",
    month: "short",
  });

  while (cur <= last) {
    days.push({
      key: toISODate(cur),
      day: cur.getDate(),
      month: cur.getMonth() + 1,
      year: cur.getFullYear(),
      label: fmt.format(cur),
    });
    cur.setDate(cur.getDate() + 1);
  }
  return days;
};

const buildHoursMap = (stats = []) => {
  const map = new Map();
  for (const s of stats) {
    map.set(`${s.month}-${s.month_day}`, Number(s.hours_worked) || 0);
  }
  return map;
};

export default function StaffingTablePage() {
  const dispatch = useDispatch();

  const { tableData: mappedData } = useSelector((state) => state?.table);

  const [dateRange, setDateRange] = useState([
    { startDate: null, endDate: null, key: "selection" },
  ]);

  const isPhone = useMediaQuery({ query: "(max-width: 480px)" });
  const isTinyPhone = useMediaQuery({ query: "(max-width: 360px)" });

  const colEmployee = isTinyPhone ? 160 : isPhone ? 190 : 280;
  const colDay = isTinyPhone ? 42 : isPhone ? 52 : 70;
  const colTotal = isTinyPhone ? 60 : isPhone ? 70 : 90;

  const isFilterActive =
    !!dateRange?.[0]?.startDate && !!dateRange?.[0]?.endDate;

  const effectiveRange = useMemo(() => {
    if (isFilterActive) {
      return { start: dateRange[0].startDate, end: dateRange[0].endDate };
    }
    return getMonthBounds(new Date());
  }, [isFilterActive, dateRange]);

  const daysInRange = useMemo(() => {
    return buildDaysInRange(effectiveRange.start, effectiveRange.end);
  }, [effectiveRange]);

  const renderHeader = useMemo(() => {
    return [
      "Подразделение / Сотрудник",
      ...daysInRange.map((d) => d.label),
      "Итог",
    ];
  }, [daysInRange]);

  useEffect(() => {
    const { start, end } = getMonthBounds(new Date());
    dispatch(getTableData(toISODate(start), toISODate(end), "Europe/Moscow"));
  }, [dispatch]);

  return (
    <div className={styles.page}>
      <div className={styles.tableHeader}>
        <PageTitle title="Штатное расписание" />

        <FilterModuleStaffingTable
          dateRange={dateRange}
          setDateRange={setDateRange}
        />
      </div>

      <div className={styles.tableContainer}>
        <div className={styles.scrollWrapper}>
          <div
            className={styles.grid}
            style={{
              gridTemplateColumns: `${colEmployee}px repeat(${daysInRange.length}, ${colDay}px) ${colTotal}px`,
            }}
          >
            {renderHeader.map((h, index) => (
              <div
                key={`${h}-${index}`}
                className={`${styles.headerCell} ${
                  index === 0 ? styles.stickyEmployee : ""
                } ${
                  index === renderHeader.length - 1 ? styles.stickyTotal : ""
                }`}
                title={h}
              >
                {h}
              </div>
            ))}

            {mappedData?.length === 0 ? (
              <p>Нет данных для отображения</p>
            ) : (
              mappedData?.map((dep) => (
                <React.Fragment key={dep.id}>
                  <div
                    className={styles.departmentCell}
                    style={{ gridColumn: "1 / -1" }}
                  >
                    <p style={{ position: "sticky", left: "14px" }}>
                      {dep.title}
                    </p>
                  </div>

                  {dep.employees.map((emp) => {
                    const hoursMap = buildHoursMap(emp.stats || []);

                    const totalHours = daysInRange.reduce((sum, d) => {
                      return sum + (hoursMap.get(`${d.month}-${d.day}`) || 0);
                    }, 0);

                    return (
                      <React.Fragment key={emp.id}>
                        <div
                          className={`${styles.employeeCell} ${styles.stickyEmployee}`}
                        >
                          <div className={styles.name}>{emp.fullname}</div>
                        </div>

                        {daysInRange.map((d) => {
                          const key = `${d.month}-${d.day}`;
                          const has = hoursMap.has(key);
                          const h = has ? hoursMap.get(key) : null;

                          return (
                            <div
                              key={`${emp.id}-${d.key}`}
                              className={styles.dayCell}
                            >
                              {has ? h : "–"}
                            </div>
                          );
                        })}

                        <div
                          className={`${styles.totalCell} ${styles.stickyTotal}`}
                        >
                          {totalHours}
                        </div>
                      </React.Fragment>
                    );
                  })}
                </React.Fragment>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
