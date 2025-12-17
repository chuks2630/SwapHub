import SingleChest from '@/components/PagesComponent/SingleChest/SingleChest'
import React from 'react'

const SingleChestPage = ({params}) => {

        return (
                <>
                    <SingleChest slug={params.slug} />
                </>
            );
}
export default SingleChestPage