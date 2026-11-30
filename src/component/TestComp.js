import { useReducer } from "react";

function reducer(state, action) { //상태 변화 함수 - state:변수, action: type 형태
    if(action.type === "INCREASE") {
        return state + action.data
    } else if(action.type === "DECREASE") {
        return state - action.data
    } else {
        return 0
    }

    //switch-case
/* switch(action.type) 
    case "INCREASE"
        return state + action.data
    case "DECREASE"
        return state - action.data
    default:
        return 0;
*/
} 

function TestComp() {
    const[count, dispatch] = useReducer(reducer, 0); //set 사용x, 0: 초깃값 
    //dispatch:상태변화 촉발 함수

    return(
        <div>
            <div>
                <h2>{count}</h2>
            </div>
            <div>
                <button onClick={() => dispatch({type:"INCREASE", data:1})}>증가</button>
                <button onClick={() => dispatch({type:"DECREASE", data:1})}>감소</button>
                <button onClick={() => dispatch({type:"0", data:0})}>0</button>
            </div>
        </div>
    );
}

export default TestComp;