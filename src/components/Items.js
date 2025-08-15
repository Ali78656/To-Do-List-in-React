import React from 'react'
import styles from './Items.module.css'

const Items = ({task ,onDone ,onDelete}) => {
  return (
    <li className={styles.Items}>
      {task.status === "pending" ?  <p>{task.name}</p> : <del>{task.name}</del>} 

      <div>
        <button style={{ color: "green" }} onClick={()=>{
          onDone(task.id)
        }}>✔️</button>
        <button style={{ color: "red" }} onClick={()=>{
          onDelete(task.id)
        }}>🗑</button>
      </div>
    </li>
  );
}

export default Items
