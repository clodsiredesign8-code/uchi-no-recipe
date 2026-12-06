export function HamburgerMenu({onClose}) {
  return(
    <div>
      <button type="button" onClick={onClose}>
        ×
      </button>
      <p>メニューを開いています</p>
    </div>
  )
}