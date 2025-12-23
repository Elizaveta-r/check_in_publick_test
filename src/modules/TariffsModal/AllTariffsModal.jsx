import styles from "./TariffsModal.module.scss";
import { TariffCard } from "../../components/TariffCard/TariffCard";
import { ImportantInfo } from "./ImportantInfo/ImportantInfo";
import { AnimatePresence } from "motion/react";
import Modal from "../../ui/Modal/Modal";
import { useState } from "react";
import { ModalTeamExpand } from "../ModalTeamExpand/ModalTeamExpand";
import { TariffConfirmModal } from "../TariffConfirmModal/TariffConfirmModal";

const TARIFF_PLANS = [
  {
    id: 1,
    name: "Бесплатный",
    price: 0,
    period: "месяц",
    maxEmployees: 5,
    description: "Для небольших команд с базовыми потребностями",
    isPopular: false,
    isCurrent: false,
    features: [
      { text: "До 5 активных сотрудников", included: true },
      {
        text: "Неограниченное количество задач, подразделений и должностей",
        included: true,
      },
      { text: "Интеграция с Telegram ботом", included: true },
      { text: "AI-контроль", included: false },
    ],
    color: "#6b7280",
    canAddEmployees: false,
  },
  {
    id: 2,
    name: "Старт",
    price: 2990,
    period: "месяц",
    maxEmployees: 10,
    description: "Для растущих команд с AI-проверкой",
    isPopular: true,
    isCurrent: true,
    features: [
      { text: "До 10 активных сотрудников", included: true },
      {
        text: "Неограниченное количество задач, подразделений и должностей",
        included: true,
      },
      { text: "Интеграция с Telegram ботом", included: true },
      { text: "AI-контроль", included: true },
    ],
    color: "#22c55e",
    canAddEmployees: true,
  },
  {
    id: 3,
    name: "Стандарт",
    price: 4990,
    period: "месяц",
    maxEmployees: 25,
    description: "Полный функционал для команд среднего размера",
    isPopular: false,
    isCurrent: false,
    features: [
      { text: "До 25 активных сотрудников", included: true },
      {
        text: "Неограниченное количество задач, подразделений и должностей",
        included: true,
      },
      { text: "Интеграция с Telegram ботом", included: true },
      { text: "AI-контроль", included: true },
    ],
    color: "#3b82f6",
    canAddEmployees: true,
  },
];

export default function AllTariffsModal({ isOpen, onClose }) {
  const [isTeamClicked, setIsTeamClicked] = useState(false);
  const [selectedTariff, setSelectedTariff] = useState(null);
  const [visibleConfirmModal, setVisibleConfirmModal] = useState(false);

  if (!isOpen) return null;

  const handleOpenTeamModal = (tariff) => {
    setIsTeamClicked(true);
    setSelectedTariff(tariff);
  };

  const handleCloseTeamModal = () => {
    setIsTeamClicked(false);
    setSelectedTariff(null);
  };

  const handleOpenConfirmModal = (tariff) => {
    setVisibleConfirmModal(true);
    setSelectedTariff(tariff);
  };

  const handleCloseConfirmModal = () => {
    setVisibleConfirmModal(false);
    setSelectedTariff(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <Modal
          isOpen={isOpen}
          onClose={onClose}
          title={`Тарифные планы`}
          description={"Выберите подходящий тариф для вашего бизнеса"}
          className={styles.modalTariff}
        >
          {/* Content */}
          <div className={styles.content}>
            <div className={styles.tariffGrid}>
              {TARIFF_PLANS.map((tariff) => (
                <TariffCard
                  key={tariff.id}
                  tariff={tariff}
                  onBuyClick={() => handleOpenConfirmModal(tariff)}
                  onTeamClick={() => handleOpenTeamModal(tariff)}
                />
              ))}
            </div>

            <ImportantInfo />
          </div>
        </Modal>
      )}
      <TariffConfirmModal
        isOpen={visibleConfirmModal}
        onClose={handleCloseConfirmModal}
        tariff={selectedTariff}
        onConfirm={handleCloseConfirmModal}
      />
      <ModalTeamExpand
        isOpen={isTeamClicked}
        onClose={handleCloseTeamModal}
        selectedTariff={selectedTariff}
      />
    </AnimatePresence>
  );
}
