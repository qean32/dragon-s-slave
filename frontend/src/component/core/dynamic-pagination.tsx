import React from 'react'
import { cn } from '@/lib/func'
import { Button, NoFindData } from '../ui'
import { useDynamicPagination } from '@/lib/hook';
import { paginationAttrType } from '@/model';

interface Props {
    className?: string
    renderItem(item: any): React.ReactNode;
    fn: Function
    param: { search: string } & paginationAttrType
}

export const DynamicPagination: React.FC<Props> = ({
    className,
    renderItem,
    fn,
    param
}: Props) => {
    const { result, loading, end, next } = useDynamicPagination<{ "id": number }>({ fn, param })

    return (
        <>
            <div className={cn('flex flex-col', className)}>
                {result.map(item => {
                    return <React.Fragment key={item.id}>{renderItem(item)}</React.Fragment>
                })}
                {!result.length && !loading && <NoFindData title={"Ничего не найденно!"} />}
                {!end && <p className='pt-3 px-7'>Конец</p>}
            </div>
            <Button children="Дальше" className='mt-5' size='lg' variant='secondary' onClick={next} />
        </>
    )
}
