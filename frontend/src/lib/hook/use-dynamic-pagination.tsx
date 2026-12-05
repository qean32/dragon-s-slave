import React from "react"
import { useBoolean } from "."
import { paginationAttrType } from "@/model"

type AttrType = {
    fn: Function,
    param: {
        search: string
    } & paginationAttrType
}

export const useDynamicPagination = <T,>({
    fn, param
}: AttrType) => {
    const { boolean: _next, swap: next } = useBoolean()
    const [skip, setSkip] = React.useState<number>(param.skip)
    const [result, setResult] = React.useState<T[]>([])

    const { boolean: end, on: onEnd } = useBoolean()
    const { boolean: loading, off: offLoading } = useBoolean(true)

    React.useEffect(() => {
        const { data, limit } = fn({ ...param, skip })
        console.log(data, result)
        setSkip(prev => prev + param.take)
        setResult(prev => [...prev, ...data])
        offLoading()
        if (limit >= skip) {
            onEnd()
        }
    }, [_next, param])

    return { result, next, loading, end }
}
