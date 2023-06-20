//make a getStaticProps page
//just use console log

export async function getStaticProps() {
    console.log('hello world')
    return {
        props: {
            time: new Date().toISOString()
        },
    }
}

export default function Test(props) {
    const { time } = props
    return (
        <div>
            <h1 style={{marginTop:"60px"}}>Test {time}</h1>
        </div>
    )
}