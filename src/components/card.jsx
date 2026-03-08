import React from 'react'

export const Card = (userInfo) => {
  return (

    <>
     <div className="child">
        <img src={userInfo.image} alt="some" />
        <h1>hello i am {userInfo.user} my age age is {userInfo.age}</h1>
     <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Pariatur aut cum soluta saepe. Nemo aperiam reprehenderit, ipsum aspernatur ipsa tenetur assumenda minus corrupti ex excepturi voluptate officia earum, quae fugiat.</p>
     <button>Hello</button>
     </div>
     
    </>
  );
}
export default Card;
