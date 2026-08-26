import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {


  const [formData, setFormData] = useState({
    firstName:"",  lastName:"",email:"", country:"India", streetAddress:"", city:"", state:"", postalCode:"",
    comments:"", candidates:false, offers:false, pushNotifications:""
  })



  function changeHandler(event){
    const{name,value,checked, type } = event.target;
    setFormData((prev)=> ({...prev, [name]: type === "checkbox"? checked: value}));

  }

  function submitHandler(event){
    event.preventDefault();
    console.log("Finally printing form data")
    console.log(formData)
  }

  return (
  <div className='flex flex-col items-center' >
    <form onSubmit={submitHandler} >

    <label htmlFor="firstName" >First Name</label>
<br/>
    <input
    type='text'
    name ="firstName"
    id='firstName'
    placeholder='Amit'
    value={formData.firstName}
    onChange={changeHandler}
    className="outline"
    />
<br/>



     <lable htmlfor="lastName" >Last Name</lable>
<br/>
    <input
    type='text'
    name ="lastName"
    id='lastname'
    placeholder='Singh'
    value={formData.lastName}
    onChange={changeHandler}
    className="outline"
    />


    <br/>



     <lable htmlfor="email" >E-Mail</lable>
<br/>
    <input
    type='email'
    name ="email"
    id='email'
    placeholder='amit784@abcd.com'
    value={formData.email}
    onChange={changeHandler}
    className="outline"
    />

    <br/>
<lable htmlfor="country"  >Country</lable>
<br/>
<select
id='country'
name='country'
value={formData.country}
onChange={changeHandler}
className='outline'

>
  <option>India</option>
    <option>United States</option>
  <option>United Kingdom</option>
  <option>Canada</option>
  <option>Mexcio</option>

</select>


<br/>


     <lable htmlfor="streetAddress" >Street Address</lable>
<br/>
    <input
    type='text'
    name ="streetAddress"
    id='streetAddress'
    placeholder='B-2/C Link Rode'
    value={formData.streetAddress}
    onChange={changeHandler}
    className="outline"
    />

    <br/>


     <lable htmlfor="city" >City</lable>
<br/>
    <input
    type='text'
    name ="city"
    id='city'
    placeholder='Delhi'
    value={formData.city}
    onChange={changeHandler}
    className="outline"
    />


        <br/>


     <lable htmlfor="state" >State/Province</lable>
<br/>
    <input
    type='text'
    name ="state"
    id='state'
    placeholder='Goa'
    value={formData.state}
    onChange={changeHandler}
    className="outline"
    />


<br/>
  <lable htmlfor=" postalCode" >PIN /Postal Code</lable>
<br/>
    <input
    type='number'
    name =" postalCode"
    id=' postalCode'
    placeholder='201204'
    value={formData. postalCode}
    onChange={changeHandler}
    className="outline"
    />



    <br/>
    <br/>
<fieldset>
<legend>By Email</legend>

<div className='flex flex-row' >


<input
id='comments'
name='comments'
type="checkbox"

checked={formData.comments}
onChange={changeHandler}
/>


<div>
  <label htmlFor='comments' >Comments</label>
  <p>Get notified when someones posts a comments on a posting</p>
</div>

</div>




<div className='flex flex-row' >


<input
id='candidates'
name='candidates'
type="checkbox"

checked={formData.candidates}
onChange={changeHandler}
/>


<div>
  <label htmlFor="candidates" >Candidates</label>
  <p>Get notified when a candidate applies for a job.</p>
</div>

</div>



<div className='flex flex-row' >


<input
id='offers'
name='offers'
type="checkbox"

checked={formData.offers}
onChange={changeHandler}
/>


<div>
  <label htmlFor="offers" >Offers</label>
  <p>Get notified when a candidate accepts or rejects an offer.</p>
</div>

</div>



</fieldset>

<br/>
<br/>

<fieldset>
  <legend>Push Notifications </legend>
  <p>These are delivered via SMS to your mobile phone.</p>
  <input
  type='radio'
  id='pushEverything'
  name='pushNotifications'
 value="Everything"
 onChange={changeHandler}

  />
  <label htmlFor="pushEverything" >Everything</label>

<br/>

 <input
  type='radio'
  id='pushEmail'
  name='pushNotifications'
 value="Same as email"
 onChange={changeHandler}

  />
  <label htmlFor="pushEmail" >Same as Email</label>

<br/>

<input
  type='radio'
  id='pushNothing'
  name='pushNotifications'
 value="No push Notification"
 onChange={changeHandler}

  />
  <label htmlFor="pushNothing" >No Push Notifications</label>

<br/>




</fieldset>


<button 
className='bg-blue-500 text-white rounded font-bold py-2 px-4'
>Save</button>








    </form>




  </div>
    
  )
}

export default App
