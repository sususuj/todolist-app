import {useParams} from 'react-router-dom'

function Detail() {
    const {id} = useParams();
    const getMovies = async () => {}
  return (
    <div>
      <h1>Movie detail</h1>
    </div>
  );
}

export default Detail;