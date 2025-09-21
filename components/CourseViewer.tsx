import React, { useState, useEffect } from 'react';
import { DisplayCourse } from '../types';
import Modal from './Modal';
import ProgressBar from './ProgressBar';

interface CourseViewerProps {
    course: DisplayCourse;
    onClose: () => void;
    onProgressUpdate: (courseId: number, newSlideIndex: number) => void;
}

const CourseViewer: React.FC<CourseViewerProps> = ({ course, onClose, onProgressUpdate }) => {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(course.currentSlideIndex || 0);

    useEffect(() => {
        // When the component mounts or the initial course changes,
        // ensure the state is synced with the prop.
        setCurrentSlideIndex(course.currentSlideIndex || 0);
    }, [course]);

    const handleNavigation = (direction: 'next' | 'prev') => {
        const newIndex = direction === 'next'
            ? Math.min(currentSlideIndex + 1, course.slides.length - 1)
            : Math.max(currentSlideIndex - 1, 0);
        
        if (newIndex !== currentSlideIndex) {
            setCurrentSlideIndex(newIndex);
            onProgressUpdate(course.id, newIndex);
        }
    };
    
    const currentSlide = course.slides[currentSlideIndex];
    const progressPercentage = Math.round(((currentSlideIndex + 1) / course.slides.length) * 100);

    return (
        <Modal isOpen={true} onClose={onClose} title={course.title}>
            <div className="space-y-4">
                <div className="text-center">
                    <h3 className="text-lg font-bold text-slate-800">{currentSlide.title}</h3>
                    <p className="text-sm text-slate-500">Slide {currentSlideIndex + 1} of {course.slides.length}</p>
                </div>
                
                <div className="p-4 bg-slate-50 rounded-lg min-h-[200px] text-slate-700">
                    <p>{currentSlide.content}</p>
                </div>

                <div>
                    <ProgressBar percentage={progressPercentage} />
                </div>
                
                <div className="flex justify-between items-center pt-2">
                    <button 
                        onClick={() => handleNavigation('prev')}
                        disabled={currentSlideIndex === 0}
                        className="px-4 py-2 bg-slate-200 text-slate-800 rounded-lg hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Previous
                    </button>
                    <button 
                        onClick={() => currentSlideIndex === course.slides.length - 1 ? onClose() : handleNavigation('next')}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                    >
                        {currentSlideIndex === course.slides.length - 1 ? 'Finish' : 'Next'}
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default CourseViewer;
