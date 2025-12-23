import styles from "./Overview.module.scss";
import { useState } from "react";
import formatWithSpaces from "../../../../utils/methods/formatNumberWithSpaces";
import { Clock, Zap, CreditCard, Eye, Info, Plus } from "lucide-react";
import TariffsModal from "../../../TariffsModal/TariffsModal";
import { AddEmployeesModal } from "../../../AddEmployeesModal/AddEmployeesModal";
import AllTariffsModal from "../../../TariffsModal/AllTariffsModal";

const TARIFF_PLAN = "Старт";
const TARIFF_END_DATE = "01.12.2025";
const balance = "10053.75";

export const Overview = () => {
  const [loading] = useState(false);
  const [isTariffsModalOpen, setIsTariffsModalOpen] = useState(false);
  const [isAddEmployeeModal, setIsAddEmployeeModal] = useState(false);

  const balanceFormatter = () => {
    if (balance) {
      return `${formatWithSpaces(balance)} ₽`;
    } else {
      return loading ? "" : "0,00 ₽";
    }
  };

  const handleChangeTariff = () => {
    setIsTariffsModalOpen(true);
  };

  const handleViewTariffs = () => {
    setIsTariffsModalOpen(true);
  };

  const handleCloseTariffsModal = () => {
    setIsTariffsModalOpen(false);
  };

  const handleOpenAddEmployeeModal = () => {
    setIsAddEmployeeModal(true);
  };

  const handleCloseAddEmployeeModal = () => {
    setIsAddEmployeeModal(false);
  };

  const handleAddEmployee = () => {
    console.log("employees added");
  };

  return (
    <div className={styles.content}>
      {/* Верхняя секция с балансом */}
      <div className={styles.header}>
        <div className={styles.headerTop}>
          {/* Баланс слева */}
          <div className={styles.balanceSection}>
            <div className={styles.title}>Состояние счёта</div>
            <div className={styles.balance}>
              {!balance && loading ? <p>Загрузка...</p> : balanceFormatter()}
            </div>
          </div>

          {/* Компактная информация справа */}
          <div className={styles.quickInfo}>
            <div className={styles.quickInfoItem}>
              <div className={styles.quickInfoLabel}>
                <Zap className={styles.quickInfoIcon} />
                Тариф
              </div>
              <div className={styles.quickInfoValue}>{TARIFF_PLAN}</div>
            </div>

            <div className={styles.quickInfoItem}>
              <div className={styles.quickInfoLabel}>
                <Clock className={styles.quickInfoIcon} />
                Действует до
              </div>
              <div className={styles.quickInfoValue}>{TARIFF_END_DATE}</div>
            </div>
          </div>
        </div>

        {/* Подсказка */}
        <div className={styles.statusTip}>
          <Info className={styles.statusIcon} />
          <span>
            Баланс автоматически списывается за услуги согласно вашему тарифу
          </span>
        </div>
      </div>

      {/* Секция действий */}
      <div className={styles.actionsContainer}>
        <button
          className={`${styles.actionButton} ${styles.primaryAction}`}
          onClick={handleChangeTariff}
        >
          <CreditCard />
          <span>Сменить тариф</span>
        </button>
        {TARIFF_PLAN !== "Бесплатный" && (
          <button
            className={`${styles.actionButton} ${styles.secondaryAction}`}
            onClick={handleOpenAddEmployeeModal}
          >
            <Plus />
            <span>Расширить команду</span>
          </button>
        )}
        <button
          className={`${styles.actionButton} ${styles.tertiaryAction}`}
          onClick={handleViewTariffs}
        >
          <Eye />
          <span>Все тарифы</span>
        </button>
      </div>

      <AddEmployeesModal
        isOpen={isAddEmployeeModal}
        onClose={handleCloseAddEmployeeModal}
        onConfirm={handleAddEmployee}
      />

      <AllTariffsModal
        isOpen={isTariffsModalOpen}
        onClose={handleCloseTariffsModal}
      />
    </div>
  );
};
