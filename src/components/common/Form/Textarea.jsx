import { FormField } from "./FormField";

import styles from "./Textarea.module.css";

export function Textarea({
  // -------------FormFieldに渡す共通のprops ---------------
  label,
  labelSize = "default",
  required = false,
  error,

  // ------------ textarea要素に渡す固有のprops ---------------
  // name:htmlForとエリアのidに設定し、結びつける
  name,
  // valueとonChange：処理に関わる系
  value,
  onChange,
  //placeholder
  placeholder,
  // 行数の初期値
  rows = 1,
  //最大文字（初期値はなし）
  maxLength,
  //入力無効かどうか
  disabled = false,
}) {
  // =========================== JSX ===========================
  // FormFieldのchildren要素としてtextarea要素を配置している
  return (
    <FormField
      label={label}
      labelSize={labelSize}
      htmlFor={name}
      required={required}
      error={error}
    >
      {/* 子要素としてtextareaタグがある */}
      {/* テキストエリア固有の見た目はstyles.textareaで指定されている */}
      {/* style属性：CSS変数を設定している */}
      <textarea
        className={`text ${styles.textarea}`}
        style={{"--textarea-rows": rows}}
        id={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        required={required}
        disabled={disabled}
      />
    </FormField>
  );
}
