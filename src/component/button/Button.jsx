import React from 'react'
import styles from './button.scss'

function Button() {
  console.log('...button', styles);
  return (
    <button className={styles.button}>
      Click here
    </button>
  )
}

export default Button