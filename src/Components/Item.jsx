export default function Item(props) {
    return (
        <item>
              <img src={props.thumbnail}></img>
              <h3 className='title'>{props.title}</h3>
              <button onClick={props.fun}>add to cart</button>
        </item>
    )
}