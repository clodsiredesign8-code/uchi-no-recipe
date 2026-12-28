import { ActionButton } from "../Button";

import styles from "./ConfirmModal.module.css";

export function ConfirmModal({
  isOpen,
  title,
  message,
  cancelIcon,
  cancelLabel = "キャンセル",
  confirmIcon,
  confirmLabel,
  onCancel,
  onConfirm,
  isConfirming,
}){
  // ============================== JSX =============================
  // これにより親から渡された isOpen が true のときだけ表示する
  if (!isOpen) {
    return null;
  }

  return (
    // 画面全体
    <div className={styles.overlay} onClick={onCancel}>
      <div
        className={styles.modal}
        // モーダルの中でのクリックは外側のオーバーレイには伝わらないようにする
        onClick={(event) => event.stopPropagation()}
      >
        <h2>{title}</h2>
        <p>{message}</p>

        <div className={styles.actions}>
          {/* キャンセルボタン */}
          <ActionButton
            type="button"
            width="full"
            variant="secondary"
            icon={cancelIcon}
            onClick={onCancel}
            disabled={isConfirming}
          >
            {cancelLabel}
          </ActionButton>

          {/* 削除実行ボタン */}
          <ActionButton
            type="button"
            width="full"
            variant="danger"
            icon={confirmIcon}
            onClick={onConfirm}
            disabled={isConfirming}
          >
            {confirmLabel}
          </ActionButton>
        </div>

      </div>
    </div>
  )
}