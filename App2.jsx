function app2(){
    const name="My Chapter";
    return(
        <>
        <h1 style={{color:"light green"}}>Page for {name}</h1>
        <div style={{display:"flex"}}>
        <img style={{width:280}} 
        src="mine.jpeg"
        alt="My Chapter"/> 
          <p className="MyChapter">My Chapter is a personal journey of self-discovery and growth. It is a time to reflect on past experiences, learn from mistakes, and set new goals for the future. My Chapter is about embracing change, taking risks, and stepping out of your comfort zone. It is a time to explore new opportunities, meet new people, and create meaningful connections. My Chapter is about finding your passion, pursuing your dreams, and living life to the fullest. It is a time to celebrate achievements, overcome challenges, and embrace the journey ahead.</p>
        </div>
        </>
    );
}
export default app2;