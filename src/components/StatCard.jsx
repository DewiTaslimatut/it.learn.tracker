function StatCard({title, value, color}){
    return(
        <div className="col-md-4">
            <div className={`card text-bg-${color}`}>
                <div className="card-body text-center">
                    <h5>{title}</h5>
                    <h2>{value}</h2>
                </div>
            </div>
        </div>
    )
}
export default StatCard;