import React from 'react'
import { useEffect } from 'react'
import './modal.css'

export default function Modal({handleClose}) {

    useEffect(() => {
        function onKeyDown(event) {
            if(event.keyCode === 27) {
                handleClose()
            }
        }
        document.addEventListener("keydown", onKeyDown);

        return () => {
            document.removeEventListener("keydown", onKeyDown)
        }
    })
  return (
    <div id="modalBackdrop" className='modalBackdrop'>
        <div id='modalContent' className='modalContent'>
            <div id='modalHeader' className='modalHeader'>
                <span className="modal-title">Modal</span>
                <span className='close-btn' onClick={handleClose}>ⅹ</span>
            </div>
            <span>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</span>
        </div>
    </div>
  )
}
