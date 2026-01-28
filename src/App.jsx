import React, { Component } from 'react'
import CourseCard from './CourseCard';
import './App.css';

export default class App extends Component {
  constructor(){
    super();
    this.state = {courses:[
      {name:"Data Structures",duration:"40hrs",price:"rs.2000",img:"img1.png"},
      {name:"Web Development",duration:"50hrs",price:"rs.3000",img:"img2.png"},
      {name:"UI/UX Design",duration:"35hrs",price:"rs.2500",img:"img3.png"},
      {name:"Machine Learning",duration:"60hrs",price:"rs.5000",img:"img4.png"}
    ]};
  }
    
  render() {
    const { courses } = this.state;
    return (
      <div>
        <div className='app'>
            <div className='header'>Course Catalog-2500090288</div>
            <div className='section'>
                {courses.map((data)=>(
                    <CourseCard key={data.name} data={data} />
                ))}
            </div>
        </div>
        <div className='footer'>Copwright © 2024 reserved. All rights reserved.</div>
      </div>
    )
  }
}
