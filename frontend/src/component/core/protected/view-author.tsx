import React from 'react'

interface Props {
    children: React.ReactNode
    reverse?: boolean
    payload_id: number | string
}


export const ViewAuthor: React.FC<Props> = ({ children, payload_id, reverse = false }: Props) => {
    if (reverse && payload_id == 1 && payload_id) {
        return
    }

    if (reverse && payload_id != 1 && payload_id) {
        return (
            <>
                {children}
            </>
        )
    }

    if (payload_id == 1 && payload_id) {
        return (
            <>
                {children}
            </>
        )
    }
}
