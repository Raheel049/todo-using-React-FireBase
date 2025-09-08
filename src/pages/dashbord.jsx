import React, { useEffect, useState } from 'react'
import InputField from '../components/InputField'
import ButtonCmp from '../components/ButtonCmp'
import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from 'firebase/firestore'
import { db } from './firebase'
import styles from "./dashbord.module.css"


const TodoAppWithFB = () => {

let [todoName, setTodoName] = useState("")
const [todos, setTodos] = useState([])
const [editedTodoName, setEditedTodoName] = useState("")

    const addTodo = async () => {
        try {
            await addDoc(collection(db, "todos"), {
                todo: todoName,
                date : new Date() 
            });
    
            // console.log("respons",res)
            fetchTodos()
            setTodoName("")
        } catch (error) {
            console.error("failed",error.message)
        }

        
    }

    const deleteAllTodo = async () => {
        console.log("deleteAllTodo")
        const getFBData = await getDocs(collection(db,"todos"))
        const deletePromiss = getFBData.docs.map((docItem) => {
            deleteDoc(doc(db, "todos", docItem.id ))
        })  

        await Promise.all(deletePromiss);
        setTodos([])
    }
    // console.log("todos",todos)

    const deleteTodo = async (id) => {
        // console.log("deleted", )
        await deleteDoc(doc(db, "todos", id))
        fetchTodos()
    }

    const [indexNum, setIndexNum] = useState(null)
    const editIndexNum = (index) => {
        setIndexNum(index)
        // console.log("editIndexNumber",indexNum)
    }

    const saveHandler = async (id) => {
       try {
        const todoRef = doc(db, "todos", id)
        await updateDoc(todoRef,{
            todo: editedTodoName,
        });

        setIndexNum(null)
        setEditedTodoName("")
        fetchTodos()
       } catch (error) {
        console.log(error.message)
       }
    }


    useEffect(() => {
        fetchTodos()
    },[])

    const fetchTodos = async () => {
        const fbData = await getDocs(collection(db, "todos"))
        const tempArr = []
        fbData.forEach((doc) => {
            // tempArr = doc.data
            // console.log(doc.data())
            tempArr.push({
                ...doc.data(),
                id: doc.id,
            })
        })
        setTodos(tempArr)
    }

  return (
    <>
        <h1 style={{textAlign:'center' , color:"white"}}>My Todos </h1>
        <div className={styles.todo}>
            <InputField placeholder="Enter todo name..." value={todoName} onChange={(e) => {
                setTodoName(e.target.value)
            }}/>
            <div>
            <ButtonCmp title="AddTodo" onClick={addTodo}/>
            <ButtonCmp title="DeleteAll" onClick={deleteAllTodo}/>
            </div>
        </div>

        <ul className={styles.cardCont}>
        {
            todos.map((obj,index) => {
                console.log(obj)
               return indexNum === index ? (
                <div key={index} className={styles.editCont}>
                    <input className={styles.editInput} placeholder='Edit todo name...' type="text" onChange={(e) => {
                        setEditedTodoName(e.target.value)
                    }} />
                    <button className={styles.saveBtn} onClick={() => saveHandler(obj.id)}>save</button>
                </div>
               ):(
                   <div key={index} className={styles.todoCard}>
                        <li><h3>{obj.todo}</h3>
                            <ButtonCmp title="Edit" onClick={() => editIndexNum(index)} />
                            <ButtonCmp title="Delete" onClick={() => deleteTodo(obj.id)}/>
                        </li>
                   </div>
               );
            })
        }
        </ul>
    </>
  )
}

export default TodoAppWithFB