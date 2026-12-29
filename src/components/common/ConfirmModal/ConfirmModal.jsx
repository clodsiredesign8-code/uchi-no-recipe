import { X } from "lucide-react";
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
  // コンポーネント側で状態変数(true or false)で管理し、
  // isOpenの状態がfalseならなにも表示せず、ボタンなどを契機に、trueになったときに下の要素を表示する
  if (!isOpen) {
    return null;
  }

  return (
    // 画面全体　★divにonclick属性をつけることで要素全体に対してクリック処理を付けられる
    <div className={styles.overlay} onClick={onCancel}>
      <div
        className={styles.modal}
        // モーダルの中でのクリックは外側のオーバーレイには伝わらないようにする
        onClick={(event) => event.stopPropagation()}
      >
        {/* 閉じるボタン */}
        <ActionButton
          type="button"
          variant="icon"
          className={styles.closeButton}
          icon={<X size={24}/>}
          onClick={onCancel}
          disabled={isConfirming}
        />

        <h2>{title}</h2>
        <p>{message}</p>

        <div className={styles.actions}>
          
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

          {/* キャンセルボタン */}
          <ActionButton
            type="button"
            width="full"
            variant="text"
            icon={cancelIcon}
            onClick={onCancel}
            disabled={isConfirming}
          >
            {cancelLabel}
          </ActionButton>

          
        </div>

      </div>
    </div>
  )
}