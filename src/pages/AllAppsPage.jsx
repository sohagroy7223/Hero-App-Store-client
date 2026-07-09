import { DiVisualstudio } from "react-icons/di";
import AppCard from "../ui/AppCard";
import { useEffect, useState } from "react";
import useAxiosInstance from "../Hook/useAxiosInstance";
// import useAxiosInstance from "../Hook/useAxiosInstance";

// import { useLoaderData } from "react-router";

const AllAppsPage = () => {
  const [apps, setApps] = useState([]);
  const [totalApp, setTotalApp] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [sort, setSort] = useState("size");
  const [order, setOrder] = useState("");
  const [searchText, setSearchText] = useState("");
  const limit = 10;
  // const apps = useLoaderData();
  const axiosInstance = useAxiosInstance();

  useEffect(() => {
    axiosInstance
      .get(
        `/apps?limit=${limit}&skip=${currentPage * limit}&sort=${sort}&order=${order}&search=${searchText}`,
      )
      .then((res) => {
        setApps(res.data.apps || []);
        setTotalApp(res.data.total || 0);
        const page = Math.ceil(res.data.total / limit);
        setTotalPages(page);
      });

    // fetch("http://localhost:5000/apps?limit=10&skip=0")
    //   .then((res) => res.json())
    //   .then((data) => {
    //     console.log(data.apps);
    //     setApps(data.apps);
    //     setTotalApp(data.total);
    //   });
  }, [axiosInstance, currentPage, sort, order, searchText]);

  const handelChange = (e) => {
    // console.log(e.target.value);
    const sortText = e.target.value;
    setSort(sortText.split("-")[0]);
    setOrder(sortText.split("-")[1]);
  };

  const handelSearch = (e) => {
    setSearchText(e.target.value);
  };

  return (
    <div>
      <title>All Apps | Hero Apps</title>
      {/* Header */}
      <div className="py-16">
        <h2 className="text-4xl font-bold text-center text-primary flex justify-center gap-3">
          Our All Applications
          <DiVisualstudio size={48} className="text-secondary"></DiVisualstudio>
        </h2>
        <p className="text-center text-gray-400">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>
      {/* Search and Count */}
      <div className="w-11/12 mx-auto flex flex-col-reverse lg:flex-row gap-5 items-start justify-between lg:items-end mt-10">
        <div>
          <h2 className="text-lg underline font-bold">
            ({totalApp}) Apps Found
          </h2>
        </div>

        <form>
          <label className="input max-w-[300px] w-[300px] input-secondary">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              onChange={handelSearch}
              type="search"
              className=""
              placeholder="Search Apps"
            />
          </label>
        </form>

        <div className="">
          <select onChange={handelChange} className="select bg-white">
            <option selected disabled={true}>
              Sort by <span className="text-xs">R / S / D</span>
            </option>
            <option value={"rating-desc"}>Ratings : High - Low</option>
            <option value={"rating-asc"}>Ratings : Low - High</option>
            <option value={"size-desc"}>Size : High - Low</option>
            <option value={"size-asc"}>Size : Low - High</option>
            <option value={"downloads-desc"}>Downloads : High - Low</option>
            <option value={"downloads-asc"}>Downloads : Low - High</option>
          </select>
        </div>
      </div>
      {/* Loading State */}
      <>
        {/* Apps Grid */}
        <div className="w-11/12 mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 my-10 gap-5">
          {apps.length === 0 ? (
            <div className="col-span-full text-center py-10 space-y-10">
              <h2 className="text-6xl font-semibold opacity-60">
                No Apps Found
              </h2>
              <button className="btn btn-primary">Show All Apps</button>
            </div>
          ) : (
            apps.map((app) => <AppCard key={app.id} app={app}></AppCard>)
          )}
        </div>
      </>
      <div className="flex justify-center flex-wrap gap-5 py-5">
        {currentPage > 0 && (
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            className="btn"
          >
            prev
          </button>
        )}
        {[...Array(totalPages).keys()].map((i, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(i)}
            className={`btn ${i === currentPage && " btn-primary"}`}
          >
            {i}
          </button>
        ))}
        {currentPage < totalPages - 1 && (
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            className="btn"
          >
            next
          </button>
        )}
      </div>
    </div>
  );
};

export default AllAppsPage;
