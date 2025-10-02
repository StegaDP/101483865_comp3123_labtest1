const resolvedPromise = async () => {
    setTimeout(() => {
        console.log({message: "delayed success!"})
    }, 500)
}

const rejectedPromise = async () => {
    setTimeout(() => {
        try{throw new Error("{ error: \'delayed exception!\' }")}
        catch (e) {
            console.error(e.message)
        }
    }, 500);
}

resolvedPromise()
rejectedPromise()