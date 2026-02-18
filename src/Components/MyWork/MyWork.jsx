
import React from 'react'
import './MyWork.css'
import mywork_data from '../../assets/mywork_data'
// import right_arrow from '../../assets/right_arrow.svg'
import working_skills from '../../assets/working_skills.png' // 👉 add your 3D image

const MyWork = () => {
  return (
    <div className='mywork'>

      <div className='mywork-title'>
        <h1>My Latest Work</h1>
      </div>

      {/* NEW WRAPPER */}
      <div className='mywork-content'>

        {/* LEFT — PROJECT GRID */}
        <div className='mywork-container'>
          {mywork_data.map((work, index) => {
            return <img key={index} src={work.w_img} alt="" />
          })}
        </div>

        {/* RIGHT — 3D IMAGE */}
        <div className='mywork-3d'>
          <img src={working_skills} alt="3d work" />
        </div>

      </div>

      {/* <div className='mywork-showmore'>
        <p>Show more</p>
        <img src={right_arrow} alt="" />
      </div> */}

    </div>
  )
}

export default MyWork

