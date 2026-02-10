import {Component}  from "react"; 
import './index.css';



class EvenOddApp extends Component{
    state = {count: 0} 

    incrementCount = () => {
        const randomNumber = Math.ceil(Math.random() * 100)
        this.setState(prevState => ({count: prevState.count + randomNumber}))
    }


    render(){
        const {count} = this.state ;
        return (
            <div className = "background-container">
                <div className = "card">
                     <h1 className = "count-heading">Count {count}</h1>
                     <p className = "count-description">{count % 2 === 0 ? "Count is Even" : "Count is Odd"}</p> 
                     <button type = "button" className = "increment-button" onClick = {this.incrementCount}> Increment</button> 
                     <p className = "random-number-description">Increase By Random Number Between 0 to 100</p>
                </div>
            </div>
        )
    }
}
export default EvenOddApp;