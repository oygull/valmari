import React, {useEffect, useState} from "react";

type CounterProps = {
  end: number;
  duration? : number;
}

const Counter: React.FC<CounterProps> = ({end, duration = 2000}) => {

  const [ count, setCount] = useState(0);

  useEffect(() => {
    let start : number | null = null;

    const step = (timestamp: number) => {
      if(start === null) start = timestamp;

      const progress = timestamp - start;
      const percentage = Math.min(progress / duration, 1);
      const value = Math.floor( percentage * end);

      setCount(value);
       console.log("progress", progress , "value", value)

      if (percentage < 1) {
        requestAnimationFrame(step);
      } else{
        setCount(end)
      }
    };
    

    requestAnimationFrame(step);
  }, [end, duration]);

 

  return(
    <h4>
      {count.toLocaleString()} +
    </h4>
  )
};

export default Counter;