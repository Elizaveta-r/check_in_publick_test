import { useEffect, useMemo, useState } from "react";
import styles from "./FilterModuleStaffingTable.module.scss";
import { getTableData } from "../../utils/api/actions/staffingTable";
import { useDispatch, useSelector } from "react-redux";
import { RingLoader } from "react-spinners";
import { Calendar, Trash2 } from "lucide-react";
import { DateRange } from "react-date-range";
import { ru } from "date-fns/locale";
import { getMonthBounds, toISODate } from "../../utils/methods/dateFormatter";

export const FilterModuleStaffingTable = ({ dateRange, setDateRange }) => {
  const dispatch = useDispatch();

  const { loadingTable } = useSelector((state) => state?.table);

  const [showCalendar, setShowCalendar] = useState(false);
  const [tempDateRange, setTempDateRange] = useState(dateRange);

  const isFilterActive =
    !!dateRange?.[0]?.startDate && !!dateRange?.[0]?.endDate;

  const rangeText = useMemo(() => {
    if (!isFilterActive) {
      const { start, end } = getMonthBounds(new Date());
      return `${start.toLocaleDateString("ru-RU")} — ${end.toLocaleDateString(
        "ru-RU"
      )}`;
    }
    return `${dateRange[0].startDate.toLocaleDateString(
      "ru-RU"
    )} — ${dateRange[0].endDate.toLocaleDateString("ru-RU")}`;
  }, [isFilterActive, dateRange]);

  useEffect(() => {
    if (showCalendar) setTempDateRange(dateRange);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showCalendar]);

  const handleApplyDateFilter = () => {
    const { startDate, endDate } = tempDateRange[0] || {};
    if (!startDate || !endDate) return;

    dispatch(
      getTableData(toISODate(startDate), toISODate(endDate), "Europe/Moscow")
    ).then((res) => {
      if (res.status == 200) {
        setDateRange(tempDateRange);
        setShowCalendar(false);
      }
    });
  };

  const handleReset = () => {
    const reset = [{ startDate: null, endDate: null, key: "selection" }];
    setDateRange(reset);
    setTempDateRange(reset);

    const { start, end } = getMonthBounds(new Date());

    dispatch(
      getTableData(toISODate(start), toISODate(end), "Europe/Moscow")
    ).then((res) => {
      if (res.status == 200) {
        setShowCalendar(false);
      }
    });
  };

  return (
    <div>
      <div className={styles.calendarControls}>
        <div className={styles.filterButtonWrapper}>
          {isFilterActive && (
            <button
              className={styles.resetButton}
              onClick={handleReset}
              title="Сбросить фильтр"
              disabled={loadingTable}
            >
              {loadingTable ? <RingLoader size={18} /> : <Trash2 size={18} />}
            </button>
          )}

          <button
            className={`${styles.filterButton} ${
              isFilterActive ? styles.active : ""
            }`}
            onClick={() => setShowCalendar((p) => !p)}
            disabled={loadingTable}
          >
            <Calendar size={18} />
            <span>{rangeText}</span>
          </button>
        </div>

        {showCalendar && (
          <div className={styles.calendarModal}>
            <DateRange
              editableDateInputs={false}
              onChange={(item) => setTempDateRange([item.selection])}
              moveRangeOnFirstSelection={false}
              ranges={tempDateRange}
              direction="vertical"
              locale={ru}
              color="#16a34a"
              maxDate={new Date()}
            />

            <button
              className={styles.applyFilterButton}
              onClick={handleApplyDateFilter}
              disabled={loadingTable}
            >
              {loadingTable && <RingLoader color="white" size={12} />}
              {loadingTable ? "Загрузка..." : "Применить и закрыть"}
            </button>

            <button
              className={styles.resetFilterButton}
              onClick={handleReset}
              disabled={loadingTable}
            >
              Сбросить
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
