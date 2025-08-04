import React, { Component } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faPen, faPlus } from "@fortawesome/free-solid-svg-icons";
import Popup from "../ui/Popup";
import { books } from "../static";

export default class Table extends Component {
  constructor() {
    super();
    this.state = {
      title: "",
      description: "",
      author: "",
      stock: "",
      genre: "",
      price: "",
      search: "",
      data: books,
      editingItem: null,
      showForm: false,
    };
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const {
      title,
      description,
      author,
      stock,
      genre,
      price,
      data,
      editingItem,
    } = this.state;

    const newItem = {
      id: editingItem ? editingItem.id : Date.now(),
      title,
      description,
      author,
      stock,
      genre,
      price,
    };

    if (editingItem) {
      this.setState({
        data: data.map((item) => (item.id === editingItem.id ? newItem : item)),
        editingItem: null,
      });
    } else {
      this.setState({ data: [...data, newItem] });
    }

    this.setState({
      title: "",
      description: "",
      author: "",
      stock: "",
      genre: "",
      price: "",
      showForm: false,
    });
  };

  handleDelete = (id) => {
    this.setState({
      data: this.state.data.filter((item) => item.id !== id),
    });
  };

  handleShowForm = () => {
    this.setState({ showForm: !this.state.showForm });
  };

  handleUpdate = (item) => {
    this.setState({
      editingItem: item,
      title: item.title,
      description: item.description,
      author: item.author,
      stock: item.stock,
      genre: item.genre,
      price: item.price,
      showForm: false,
    });
    this.handleShowForm();
  };

  render() {
    const {
      showForm,
      data,
      title,
      description,
      author,
      stock,
      genre,
      price,
      search,
    } = this.state;

    const filteredData = data.filter(
      (item) =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.author.toLowerCase().includes(search.toLowerCase()) ||
        item.genre.toLowerCase().includes(search.toLowerCase())
    );

    return (
      <div className="container mx-auto w-full">
        <div className="w-full h-auto mt-2.5 flex gap-2">
          <form className="flex-1">
            <input
              className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00a37a]"
              value={search}
              onChange={(e) => this.setState({ search: e.target.value })}
              type="text"
              placeholder="Search..."
            />
          </form>
          <button
            onClick={this.handleShowForm}
            className="px-4 py-2 bg-[#00a37a] hover:bg-[#008c68] rounded-lg text-white transition"
          >
            <FontAwesomeIcon icon={faPlus} />
          </button>
        </div>

        {showForm && (
          <Popup>
            <div className="bg-white p-6 rounded-2xl shadow-xl w-[800px] max-w-[90%] mx-auto text-center">
              <h2 className="font-bold text-3xl">Add book</h2>
              <form
                onSubmit={this.handleSubmit}
                className="mt-4 flex flex-col gap-3 text-start"
              >
                <label>Title</label>
                <input
                  className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00a37a]"
                  required
                  value={title}
                  onChange={(e) => this.setState({ title: e.target.value })}
                  type="text"
                  placeholder="title"
                />

                <label>Description</label>
                <input
                  className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00a37a]"
                  required
                  value={description}
                  onChange={(e) =>
                    this.setState({ description: e.target.value })
                  }
                  type="text"
                  placeholder="description"
                />

                <label>Author</label>
                <input
                  className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00a37a]"
                  required
                  value={author}
                  onChange={(e) => this.setState({ author: e.target.value })}
                  type="text"
                  placeholder="author"
                />

                <label>Stock</label>
                <input
                  className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00a37a]"
                  required
                  value={stock}
                  onChange={(e) => this.setState({ stock: e.target.value })}
                  type="number"
                  placeholder="stock"
                />

                <label>Genre</label>
                <select
                  className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00a37a]"
                  required
                  value={this.state.genre}
                  onChange={(e) => this.setState({ genre: e.target.value })}
                >
                  <option value="">Janrni tanlang</option>
                  <option value="Fantastika">Fantastika</option>
                  <option value="Tarixiy">Tarixiy</option>
                  <option value="Sarguzasht">Sarguzasht</option>
                  <option value="Ilmiy">Ilmiy</option>
                  <option value="Dramma">Dramma</option>
                  <option value="Detektiv">Detektiv</option>
                  <option value="Romantik">Romantik</option>
                  <option value="Psixologik">Psixologik</option>
                  <option value="Triller">Triller</option>
                  <option value="Motivatsion">Motivatsion</option>
                </select>

                <label>Price</label>
                <input
                  className="w-full border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#00a37a]"
                  required
                  value={price}
                  onChange={(e) => this.setState({ price: e.target.value })}
                  type="number"
                  placeholder="price"
                />

                <div className="flex justify-between">
                  <button className="bg-[#00a37a] text-white px-4 py-2 rounded hover:bg-[#008c68]">
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={this.handleShowForm}
                    className="text-gray-500 hover:text-black"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </Popup>
        )}

        <div className="container mx-auto  mb-5 mt-7">
          <table className="w-full mx-auto shadow-[0_22px_70px_4px_rgba(0,0,0,0.20)] rounded-[10px] overflow-hidden border-b-[green]">
            <thead className="bg-[#00a37a] text-white">
              <tr>
                <th className="p-[15px_10px] text-left text-[16px]">№</th>
                <th className="p-[15px_10px] text-left text-[16px]">Title</th>
                <th className="p-[15px_10px] text-left text-[16px]">
                  Description
                </th>
                <th className="p-[15px_10px] text-left text-[16px]">Author</th>
                <th className="p-[15px_10px] text-left text-[16px]">Stock</th>
                <th className="p-[15px_10px] text-left text-[16px]">Genre</th>
                <th className="p-[15px_10px] text-left text-[16px]">Price</th>
                <th className="p-[15px_10px] text-left text-[16px]">Delete</th>
                <th className="p-[15px_10px] text-left text-[16px]">Update</th>
              </tr>
            </thead>
            <tbody className="[&>tr:nth-child(even)]:bg-[#F3F3F3] [&>tr:nth-child(even)]:text-[#549a7b] [&>tr:nth-child(even)]:hover:bg-[rgba(129,129,128,0.301)]">
              {filteredData.map((item, index) => (
                <tr
                  key={item.id}
                  className="bg-white text-[#333] text-[15px] hover:bg-[rgba(129,129,128,0.301)]"
                >
                  <td className="p-[12px_10px] border-b border-[#ddd]">
                    {index + 1}
                  </td>
                  <td className="p-[12px_10px] border-b border-[#ddd]">
                    {item.title}
                  </td>
                  <td className="p-[12px_10px] border-b border-[#ddd]">
                    {item.description}
                  </td>
                  <td className="p-[12px_10px] border-b border-[#ddd]">
                    {item.author}
                  </td>
                  <td className="p-[12px_10px] border-b border-[#ddd]">
                    {item.stock}
                  </td>
                  <td className="p-[12px_10px] border-b border-[#ddd]">
                    {item.genre}
                  </td>
                  <td className="p-[12px_10px] border-b border-[#ddd]">
                    {item.price}
                  </td>
                  <td
                    onClick={() => this.handleDelete(item.id)}
                    className="p-[12px_10px] border-b border-[#ddd] cursor-pointer"
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </td>
                  <td
                    onClick={() => this.handleUpdate(item)}
                    className="p-[12px_10px] border-b border-[#ddd] cursor-pointer"
                  >
                    <FontAwesomeIcon icon={faPen} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
}
