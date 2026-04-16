
function ProjectCard({ titulo, descricao, link }) {
 return (
<article className= "card">
    <h3>{titulo}</h3>
    <p>{descricao}</p>
    <a href={link} target="_blank" rel="noopener noreferrer">
        Ver o Projeto
    </a>
</article>
 );
}

export default ProjectCard;