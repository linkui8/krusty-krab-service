import {useState, useEffect} from 'react'
import Modal from 'react-modal'
import './SkillsList.css'


const skillsData = [
    {
        id: 'frontend',
        title: 'FRONTEND',
        icon: 'FRONT',
        description: 'Создаю красивые интерфейсы, анимации и формы.',
        skills: ['React', 'JavaScript', 'HTML/CSS', 'Motion']
    },
    {
        id: 'backend',
        title: 'BACKEND',
        icon: 'BACK',
        description: 'Создаю работающие баззы данных, держу связь с фронтендом через API.',
        skills: ['Python', 'Java', 'Spring', 'Flask', 'FASTAPI', 'PostgreSQL', 'Node.js', 'Redis']
    }
]


export default function SkillsList() {
    const [activeSkill, setActiveSkill] = useState(null)
    return (
        <section className='skills-section'>
            <h2>My Skills</h2>
            <div className='skills-grid'>
                {skillsData.map(skill => (
                    <button
                    key={skill.id}
                    className="skill-card"
                    onClick={() => setActiveSkill(skill)}>
                        <span className="skill-icon">{skill.icon}</span>
                        <h3>{skill.title}</h3>
                    </button>
                ))}
            </div>

                <Modal 
                isOpen={activeSkill !== null}
                onRequestClose={() => setActiveSkill(null)}
                className="modal-content"
                overlayClassName="modal-overlay"
                contentLabel = {activeSkill?.title || 'Skill'}
                >
                {activeSkill && (
                    <>
                    <h2>{activeSkill.title}</h2>
                    <p>{activeSkill.description}</p>
                    <ul>
                        {activeSkill.skills.map(item => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                    <button onClick = {() => setActiveSkill(null)}>Закрыть</button>
                    </>
                )}

                </Modal>

        </section>
    )
}