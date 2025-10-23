import JobCard from "./jobCard"
import Pagination from "./Pagination"

function JobList() {
    return (
        <section>
                <h2>Resultados de búsqueda</h2>

                <div className="jobs-listings">
                    <JobCard
                        titulo="Desarrollador/a Frontend React.js"
                        empresa="Tech Solutions"
                        ubicacion="Remoto"
                        descripcion="Únete a nuestro equipo como desarrollador/a frontend especializado en React.js. Trabaja en proyectos innovadores y colabora con un equipo dinámico."
                    />
                </div>

                <Pagination />
            </section>
    )
}
export default JobList