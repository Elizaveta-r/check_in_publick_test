import React, { useState } from "react";
import { X, Check, Crown, Users, Zap } from "lucide-react";

import styles from "./TariffConfirmModal.module.scss";

// TariffConfirmModal.jsx
export const TariffConfirmModal = ({ tariff, isOpen, onClose, onConfirm }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setIsProcessing(true);
    await onConfirm(tariff);
    setIsProcessing(false);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div
          className={styles.colorStripe}
          style={{
            background: `linear-gradient(90deg, ${tariff.color}, #06b6d4)`,
          }}
        />

        <button
          onClick={onClose}
          className={styles.closeButton}
          disabled={isProcessing}
        >
          <X size={20} />
        </button>

        <div className={styles.content}>
          <div className={styles.header}>
            <div className={styles.iconWrapper}>
              {tariff.isPopular ? <Crown size={32} /> : <Zap size={32} />}
            </div>
            <h2 className={styles.title}>Подтверждение покупки</h2>
            <p className={styles.subtitle}>
              Вы выбрали тариф{" "}
              <span className={styles.tariffName}>{tariff.name}</span>
            </p>
          </div>

          <div className={styles.tariffCard}>
            <div className={styles.tariffHeader}>
              <div className={styles.tariffInfo}>
                <h3 className={styles.tariffTitle}>
                  {tariff.name}
                  {tariff.isPopular && (
                    <span className={styles.popularBadge}>Популярный</span>
                  )}
                </h3>
                <div className={styles.priceBlock}>
                  <div className={styles.price}>
                    {tariff.price.toLocaleString("ru-RU")} ₽
                  </div>
                  <div className={styles.period}>/ {tariff.period}</div>
                </div>
              </div>

              <p className={styles.tariffDescription}>{tariff.description}</p>
            </div>

            <div className={styles.features}>
              {tariff.features.slice(0, 3).map((feature, index) => (
                <div key={index} className={styles.feature}>
                  <div
                    className={`${styles.featureIcon} ${
                      feature.included ? styles.included : styles.excluded
                    }`}
                  >
                    {feature.included ? <Check size={14} /> : <X size={14} />}
                  </div>
                  <span
                    className={`${styles.featureText} ${
                      feature.included ? styles.included : styles.excluded
                    }`}
                  >
                    {feature.text}
                  </span>
                </div>
              ))}
              {tariff.maxEmployees && (
                <div className={`${styles.feature} ${styles.employeesFeature}`}>
                  <div className={styles.featureIcon}>
                    <Users size={14} />
                  </div>
                  <span className={styles.featureText}>
                    До {tariff.maxEmployees} активных сотрудников
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className={styles.paymentInfo}>
            <p className={styles.paymentText}>
              <strong>💳 Безопасная оплата</strong>
              После нажатия кнопки вы будете перенаправлены на защищенную
              страницу оплаты Робокасса
            </p>
          </div>

          <div className={styles.actions}>
            <button
              onClick={onClose}
              disabled={isProcessing}
              className={`${styles.button} ${styles.cancelButton}`}
            >
              Отменить
            </button>
            <button
              onClick={handleConfirm}
              disabled={isProcessing}
              className={`${styles.button} ${styles.confirmButton}`}
            >
              {isProcessing ? (
                <>
                  <div className={styles.spinner} />
                  Обработка...
                </>
              ) : (
                <>💳 Оплатить {tariff.price.toLocaleString("ru-RU")} ₽</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
