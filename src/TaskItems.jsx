import React, { useContext } from 'react';
import { taskContext } from './TaskContext';

const TaskItems = ()=>{
    const {taskItems ,setTaskItems}= useContext(taskContext);
    const handleSetIsDone=(id)=>{
        const index= taskItems.findIndex(t=>t.id===id);
        let newTaskItems =[...taskItems];
        newTaskItems[index].isDone=!newTaskItems[index].isDone;
        setTaskItems(newTaskItems);

    }


    const handleDeleteItem=(id)=>{
     let newTasks = taskItems.filter(t => t.id !== id);

      setTaskItems(newTasks);


    }

    if(taskItems.length){
         return (
        <ul className="list-group m-0 p-0 mt-2">
            {
                taskItems.map(t=>(
                  <li className={`list-group-item d-flex justify-content-between 
                         ${t.isDone ? "list-group-item-success" : ""}` }>

                        {t.title}
                        <span>
                            {
                                t.isDone ? ( <i className="me-3 pointer fas fa-times text-warning transition_200 text_hover_shadow" onClick={()=>handleSetIsDone(t.id)}></i>)
                                :
                                (<i  className="me-3 pointer fas fa-check text-success transition_200 text_hover_shadow "onClick={()=>handleSetIsDone(t.id)} ></i>)
                            }
                        <i className="me-3 pointer fas fa-trash text-danger transition_200 text_hover_shadow"onClick={()=>handleDeleteItem(t.id)} ></i>
                        </span>
                     </li>
                ))
            }          
        </ul>    
    )

    }
    else{
        <h4 className="text-center text-danger mt-4">هیچ کاری ثبت نشده....!</h4>

    }
   
}

export default TaskItems;