import React from 'react'
import image from  "../assets/images/details-img-1.png"

const ImageCaption = () => {
  return (
    <figure className="my-6 max-w-xl px-4 mx-auto py-10">
      <img src={image} className="w-full block rounded-sm" />
      <figcaption className="mt-3 pl-3 border-l-2 border-red-500 text-sm text-gray-600 leading-snug">
        <p>
          The casket of Rep. John Lewis moves over the Edmund Pettus Bridge by
          horse drawn carriage during a memorial service for Lewis in Selma,
          Ala., on July 26, 2020. <span className='text-red-500'>John Bazemore / AP</span>
        </p>
      </figcaption>
    </figure>
  );
}

export default ImageCaption
