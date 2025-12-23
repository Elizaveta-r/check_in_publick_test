import React, { useState } from "react";
import { Users, Plus, Minus, X, Info, CreditCard } from "lucide-react";
import styles from "./AddEmployeesModal.module.scss";

const ADDITIONAL_EMPLOYEE_COST = 150;

export const AddEmployeesModal = ({
  isOpen,
  onClose,
  currentPlan = "Старт",
  currentEmployees = 10,
  onConfirm,
}) => {
  const [additionalCount, setAdditionalCount] = useState(0);

  if (!isOpen) return null;

  const handleEmployeeChange = (delta) => {
    setAdditionalCount((prev) => Math.max(0, prev + delta));
  };

  const calculateTotal = () => {
    return additionalCount * ADDITIONAL_EMPLOYEE_COST;
  };

  const handleConfirm = () => {
    if (additionalCount > 0) {
      onConfirm?.(additionalCount);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <button className={styles.closeButton} onClick={onClose}>
            <X size={24} />
          </button>

          {/* <div className={styles.iconWrapper}>
            <Users size={36} strokeWidth={2.5} />
          </div> */}
          <h2 className={styles.title}>Расширить команду</h2>
          <p className={styles.subtitle}>
            Добавьте дополнительные места для сотрудников
          </p>
        </div>

        <div className={styles.content}>
          {/* Текущий план */}
          <div className={styles.currentPlanInfo}>
            <div>
              <div className={styles.planLabel}>Текущий тариф</div>
              <div className={styles.planName}>{currentPlan}</div>
            </div>
            <div className={styles.employeesCount}>
              <div className={styles.employeesNumber}>{currentEmployees}</div>
              <div className={styles.employeesLabel}>сотрудников</div>
            </div>
          </div>

          {/* Добавление сотрудников */}
          <div className={styles.employeeAdder}>
            <div className={styles.employeeAdderControls}>
              <button
                onClick={() => handleEmployeeChange(-1)}
                disabled={additionalCount === 0}
                className={styles.employeeButton}
              >
                <Minus size={20} />
              </button>
              <span className={styles.employeeCount}>{additionalCount}</span>
              <button
                onClick={() => handleEmployeeChange(1)}
                className={styles.employeeButton}
              >
                <Plus size={20} />
              </button>
            </div>

            <p className={styles.totalEmployees}>
              Итого: {currentEmployees + additionalCount} сотрудников
            </p>
          </div>

          {/* Расчет стоимости */}

          <div className={styles.priceBreakdown}>
            <div className={styles.priceRow}>
              <span className={styles.priceLabel}>
                {additionalCount} × {ADDITIONAL_EMPLOYEE_COST} ₽
              </span>
              <span className={styles.priceValue}>
                {calculateTotal().toLocaleString("ru-RU")} ₽
              </span>
            </div>
            <div className={styles.priceRow}>
              <span className={styles.priceLabel}>Итого к оплате</span>
              <span className={styles.totalPrice}>
                {calculateTotal().toLocaleString("ru-RU")} ₽/мес
              </span>
            </div>
          </div>

          {/* Информация */}
          <div className={styles.infoBox}>
            <Info size={20} className={styles.infoIcon} />
            <p className={styles.infoText}>
              Дополнительные места будут добавлены к вашему тарифу. Оплата
              спишется автоматически с баланса.
            </p>
          </div>

          {/* Кнопки действий */}
          <div className={styles.actions}>
            <button
              className={`${styles.button} ${styles.buttonSecondary}`}
              onClick={onClose}
            >
              Отмена
            </button>
            <button
              className={`${styles.button} ${styles.buttonPrimary}`}
              onClick={handleConfirm}
              disabled={additionalCount === 0}
            >
              <CreditCard size={18} />
              <span>Добавить места</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
