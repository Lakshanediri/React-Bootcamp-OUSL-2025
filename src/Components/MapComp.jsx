function MapComp(){
    const Data = [
  {
    title: "Getting Started with JavaScript",
    subtitle: "The Language of the Web",
    paragraph: "JavaScript is a versatile programming language used to add interactivity and dynamic behavior to websites. It works alongside HTML and CSS to create rich user experiences."
  },
  {
    title: "The Importance of Cybersecurity",
    subtitle: "Protecting Your Digital Life",
    paragraph: "In today's connected world, safeguarding your personal and professional data is essential. Cybersecurity measures like strong passwords and multi-factor authentication help prevent unauthorized access."
  },
  {
    title: "Time Management Tips",
    subtitle: "Boost Your Productivity",
    paragraph: "Effective time management involves setting clear goals, prioritizing tasks, and minimizing distractions. Using tools like planners or digital apps can help you stay organized and focused."
  }
];

    return (
        <div>
            {Data.map()}
        </div>
    )
}