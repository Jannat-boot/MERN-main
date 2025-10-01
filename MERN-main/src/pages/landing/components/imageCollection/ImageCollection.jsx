import React, { useEffect, useState, useRef } from 'react';
import './ImageCollection.scss';
import api from '../../../../utils/api';
import { MainContainer } from '../../../../global/styles/globalStyle';

const ImageCollection = () => {
    const [list, setList] = useState([]);
    const [page, setPage] = useState(1);
    const loaderDiv = useRef(null);

    useEffect(() => {
        api
            .get(`search/photos?query=office&page=${page}`) // ✅ Backticks use کیے ہیں
            .then(res => {
                setList(prevList => [...prevList, ...res.data.results]); // ✅ نئے results کو جوڑ دیا
            })
            .catch(err => {
                console.log(err);
            });
    }, [page]);

    useEffect(() => {
        if (list.length > 0) {
            let obs = new IntersectionObserver((entries) => {
                const entry = entries[0];
                if (entry.isIntersecting) {
                    setPage(prev => prev + 1);
                }
            });
            if (loaderDiv.current) {
                obs.observe(loaderDiv.current);
            }
            return () => obs.disconnect(); // ✅ Cleanup observer
        }
    }, [list.length]);

    return (
        <MainContainer className='imageCollectionContainer'>
            {list.map(({ links }, index) => (
                <img width={'100px'} key={index} src={links.download} alt='' />
            ))}
            <div ref={loaderDiv}></div>
        </MainContainer>
    );
};

export default ImageCollection;
