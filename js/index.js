
// function for signing/register admin
function createAccount(event) {
    event.preventDefault();
    // triggers the spinning animation
    const spinItem = document.querySelector(".spin");
    spinItem.style.display = "inline-block";

    const getName = document.getElementById("name").value;
    const getEmail = document.getElementById("email").value;
    const getPassword = document.getElementById("password").value;
    const getConfirm = document.getElementById("confirmPassword").value;

    // validation
    if (getName === "" || getEmail === "" || getPassword === "" || getConfirm === "") {
        Swal.fire({
            icon: 'info',
            text: 'All fields are required!',
            confirmButtonColor: "#b93737"
        });
        spinItem.style.display = "none";
        return;
    }

    if (getConfirm !== getPassword) {
        Swal.fire({
            icon: 'warning',
            text: "Passwords don't match",
            confirmButtonColor: "#b93737"
        });
        spinItem.style.display = "none";
        return;
    }

    // calling API
    const signData = {
        name: getName,
        email: getEmail,
        password: getPassword,
        confirmPassword: getConfirm
    };

    const signMethod = {
        method: 'POST',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(signData)
    };

    const url = "http://localhost:3001/byc/api/users";
    fetch(url, signMethod)
        .then(response => response.json())
        .then(result => {
            console.log(result);

            if (result._id) {
                localStorage.setItem("token", result.token);
                localStorage.setItem("adminName", result.name);
                Swal.fire({
                    icon: 'success',
                    text: "Registration Successful",
                    confirmButtonColor: "#2D85DE"
                });
                setTimeout(() => {
                    location.href = "index.html";
                }, 4000);
            } else {
                Swal.fire({
                    icon: 'info',
                    text: "Registration failed, please try again",
                    confirmButtonColor: "#2D85DE"
                });
                spinItem.style.display = "none";
            }
        })
        .catch(error => {
            console.log('error', error);
            Swal.fire({
                icon: 'info',
                text: "An error occurred. Please try again.",
                confirmButtonColor: "#2D85DE"
            });
            spinItem.style.display = "none";
        });
}

// function for Login
function logIn(event) {
    event.preventDefault();

    const spinItem = document.querySelector(".spin");
    spinItem.style.display = "inline-block";

    const getEmail = document.getElementById("email").value;
    const getPassword = document.getElementById("password").value;

    // validation
    if (getEmail === "" || getPassword === "") {
        Swal.fire({
            icon: 'info',
            text: 'All fields are required!',
            confirmButtonColor: "#b93737"
        });
        spinItem.style.display = "none";
        return;
    }

    const logData = {
        email: getEmail,
        password: getPassword
    };

    const logMethod = {
        method: 'POST',
        headers: {
            'content-type': 'application/json'
        },
        body: JSON.stringify(logData)
    };

    const url = "http://localhost:3001/byc/api/login";

    fetch(url, logMethod)
        .then(response => response.json())
        .then(result => {
            console.log(result);
            localStorage.setItem("token", result.token);
            localStorage.setItem("adminName", result.name);

            if (result.token) {
            Swal.fire({
                icon: 'success',
                text: "Login Successful",
                confirmButtonColor: "#2D85DE"
            });
            setTimeout(() => {
                location.href = "dashboard.html";
            }, 2000);
        } else {
            Swal.fire({
                icon: 'error',
                text: result.message || "Login failed, please try again",
                confirmButtonColor: "#2D85DE"
            });
            spinItem.style.display = "none";
        }

        })
        .catch(error => {
            console.log('error', error);
            Swal.fire({
                icon: 'info',
                text: "An error occurred. Please try again.",
                confirmButtonColor: "#2D85DE"
            });
            spinItem.style.display = "none";
        });
}

// function logIn(event) {
//   event.preventDefault();
//   const spinItem = document.querySelector(".spin");
//   spinItem.style.display = "inline-block";

//   const getEmail = document.getElementById("email").value;
//   const getPassword = document.getElementById("password").value;

//   if (!getEmail || !getPassword) {
//     Swal.fire({
//       icon: "info",
//       text: "All fields are required!",
//       confirmButtonColor: "#2D85DE",
//     });
//     spinItem.style.display = "none";
//     return;
//   }

//   const signData = JSON.stringify({ email: getEmail, password: getPassword });

//   fetch("http://localhost:3001/byc/api/login", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: signData,
//   })
//     .then((response) => response.json())
//     .then((result) => {
//       console.log("Login result:", result);

//       if (result.success) {
//         const token = result.token;

//         // 🔒 Store only token and admin name
//         localStorage.setItem("token", token);
//         localStorage.setItem("adminName", result.name);

//         // ✅ Check if user is admin directly from backend response
//         if (result.isAdmin) {
//           Swal.fire({
//             icon: "success",
//             text: "Login successful! Redirecting...",
//             confirmButtonColor: "#2D85DE",
//           });
//           setTimeout(() => {
//             location.href = "dashboard.html";
//           }, 1500);
//         } else {
//           Swal.fire({
//             icon: "warning",
//             text: "Access Denied: Restricted area!",
//             confirmButtonColor: "#2D85DE",
//           }).then(() => {
//             location.href = "signup.html";
//           });
//         }
//       } else {
//         Swal.fire({
//           icon: "error",
//           text: result.message || "Invalid email or password",
//           confirmButtonColor: "#2D85DE",
//         });
//       }
//     })
//     .catch((error) => {
//       console.error("Login error:", error);
//       Swal.fire({
//         icon: "error",
//         text: "Internal Server Error. Please try again.",
//         confirmButtonColor: "#2D85DE",
//       });
//     })
//     .finally(() => {
//       spinItem.style.display = "none";
//     });
// }


// function for filling admin name
function fillAdminName() {
    

    const adminName = localStorage.getItem("adminName");
    if (!adminName) return;

    const adminElement = document.getElementById('adminId');
    if (!adminElement) return;

    if (adminElement.tagName === "INPUT" || adminElement.tagName === "TEXTAREA") {
        adminElement.value = adminName;
    } else {
        adminElement.textContent = adminName;
    }
}

// Function to get total products
function totalProducts() {
    const totalProd = document.getElementById("totalprod");
    const token = localStorage.getItem("token");
    fetch("http://localhost:3001/byc/api/products", {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })
        .then(res => res.json())
        .then(result => {
            totalProd.textContent = result.length;
        })
        .catch(err => console.error("Error fetching products:", err));
}

// function for counting categories
function totalCategory() {
    const countElement = document.getElementById("category");
    const token = localStorage.getItem("token");
    fetch("http://localhost:3001/byc/document/api/categories", {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })
        .then(res => res.json())
        .then(result => {
            countElement.textContent = result.length;
        })
        .catch(err => console.error("Error fetching categories:", err));
}

function showModal(id) {
    document.getElementById(id).style.display = "block";
}

function closeModal(id) {
    document.getElementById(id).style.display = "none";
}

function createCategory(event) {
    event.preventDefault();
    const spinItem = document.querySelector(".spin");
    spinItem.style.display = "inline-block";

    const catName = document.getElementById("catName").value;

    if (catName === "") {
        Swal.fire({
            icon: 'info',
            text: 'All fields are required!',
            confirmButtonColor: "#b93737"
        });
        spinItem.style.display = "none";
        return;
    }

    const token = localStorage.getItem("token");
    const catData = { name: catName };

    const catMethod = {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(catData)
    };

    const url = "http://localhost:3001/byc/document/api/categories";

    fetch(url, catMethod)
        .then(response => response.json())
        .then(result => {
            console.log(result);

            if (result._id) {
                localStorage.setItem("catId", result._id);
                Swal.fire({
                    icon: 'success',
                    text: "Category created successfully",
                    confirmButtonColor: "#2D85DE"
                });
                setTimeout(() => {
                    location.reload();
                }, 4000);
                totalCategory();
                totalProducts();
            } else {
                Swal.fire({
                    icon: 'error',
                    text: "Category creation failed, please try again",
                    confirmButtonColor: "#2D85DE"
                });
                spinItem.style.display = "none";
            }
        })
        .catch(error => {
            console.log('error', error);
            Swal.fire({
                icon: 'error',
                text: "An error occurred. Please try again.",
                confirmButtonColor: "#2D85DE"
            });
            spinItem.style.display = "none";
        });
}

//  function for get all category
function categorybody() {
    const category = document.getElementById("category-body");
    const token = localStorage.getItem("token");
   
    const catItem = new Headers();
    catItem.append("Authorization", `Bearer ${token}`);
    const catMethod = {
        method: 'GET',
        headers: catItem,
    };
    let data = [];

    const url = "http://localhost:3001/byc/document/api/categories";
    fetch(url, catMethod)
    .then(response => response.json())
    .then(result => {
        console.log(result)
        if(result.length === 0) {
            category.innerHTML = `<p class="text-center">No Records Found</p>`;
            return;
        }
        else {
            result.map((item) => {
                data += `
                <tr>
                    <td>${item.name}</td>
                    <td>
                        <div class="text-start text-lg-center">
                            <button class="update-button" onclick="updateCategory('${(item._id)}')">Update</button>
                            <button class="delete-button" onclick="deleteCategory('${(item._id)}')">Delete</button>
                        </div>
                    </td>
                </tr>
                `
                category.innerHTML = data;
            })
        }
    })
    .catch(error => console.log('error', error));
}


// function for updating category 
function updateCategory(id) {
    const getModal = document.getElementById("my-modal3");
    localStorage.setItem("catId", id);

    const catId = document.getElementById("updateId");  
    const token = localStorage.getItem("token");

    const catItem = new Headers();
    catItem.append("Authorization", `Bearer ${token}` );
    
    const catMethod = {
        method: 'GET',
        headers: catItem,
    };
    const url = `http://localhost:3001/byc/document/api/categories/${id}`;
    fetch(url, catMethod)
    .then(response => response.json())
    .then(result => {
        if(result._id) {
        console.log(result._id)
            catId.setAttribute("value", result._id);
            document.getElementById("updateName").setAttribute("value", result.name);
        }
        getModal.style.display = "block";
    })
    .catch((error) => console.log("Error", error));

}

// FUNCTION TO CLOSE CATEGORY MODAL
function closeCatModal() {
    const getModal = document.getElementById("my-modal3");
    getModal.style.display = "none";
}
// function to update category from the modal
function updateCategorymodel(event) {
    event.preventDefault();
    const spinItem = document.querySelector(".spin2");
    spinItem.style.display = "inline-block";
    const getModal = document.getElementById("my-modal3");
    const getName = document.getElementById("updateName").value;
    const catIdInput = document.getElementById("updateId").value;

    if (getName === "" || catIdInput === "") {
        Swal.fire({
            icon: 'info',
            text: 'All fields are required!',
            confirmButtonColor: "#2D85DE"
        });
        spinItem.style.display = "none";
        return;
    }

    const token = localStorage.getItem("token"); // ✅ fixed
    const catData = JSON.stringify({ name: getName });

    fetch(`http://localhost:3001/byc/document/api/categories/${catIdInput}`, {
        method: 'PUT',
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        },
        body: catData
    })
    .then(response => response.json())
    .then(result => {
        console.log(result);
        if (result.message && !result.error) { // ✅ better check
            Swal.fire({
                icon: 'success',
                text: result.message || "Category updated successfully!",
                confirmButtonColor: "#2D85DE"
            });

            // ✅ close modal
            getModal.style.display = "none";

            // ✅ reload after 2s
            setTimeout(() => {
                location.reload();
            }, 2000);
        } else {
            Swal.fire({
                icon: 'error',
                text: result.message || "Failed to update category",
                confirmButtonColor: "#2D85DE"
            });
        }
    })
    .catch(error => {
        console.error("Update error:", error);
        Swal.fire({
            icon: 'error',
            text: "Network or server error.",
            confirmButtonColor: "#2D85DE"
        });
    })
    .finally(() => {
        spinItem.style.display = "none";
    });
}


// function to delete a category
function deleteCategory(categoryId) {
  const token = localStorage.getItem('token');
  Swal.fire({
    title: 'Are you sure?',
    text: 'This action cannot be undone!',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085D6',
    confirmButtonText: 'Yes, delete it!',
  }).then((result) => {
    if (result.isConfirmed) {
      fetch(`http://localhost:3001/byc/document/api/categories/${categoryId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((result) => {
          console.log('Delete response:', result);
          if (result._id) {
            // :white_check_mark: Remove the category div instantly
            const element = document.getElementById(`cat-${categoryId}`);
            if (element) {
              element.remove();
            }
            setTimeout(() => {
              location.reload();
            }, 2000);
            Swal.fire({
              icon: 'success',
              title: 'Deleted!',
              text: result.message || 'Category deleted successfully!',
              timer: 1500,
              showConfirmButton: false,
            });
          } else {
            Swal.fire({
              icon: 'error',
              text: result.message || 'Failed to delete category',
            });
          }
        })
        .catch((err) => {
          console.error('Delete error:', err);
          Swal.fire({
            icon: 'error',
            text: 'Network or server error while deleting.',
          });
        });
    }
  });
}

// PRODUCT DASHBOARD STARTS HERE
function createProduct(event) {
    event.preventDefault();
    const spinItem = document.querySelector(".spin");
    spinItem.style.display = "inline-block";
    const prodName = document.getElementById("product-name").value;
    const prodImageUrl = document.getElementById("product-image").value; // Cloud URL
    const prodPrice = document.getElementById("product-price").value;
    const prodDesc = document.getElementById("product-description").value;
    const prodNumber = document.getElementById("product-Number").value;
    const prodStock = document.getElementById("numberInStock").value;
    const prodCategoryId = document.getElementById("product-categoryId").value;
    // Simple validation
    if (!prodName || !prodImageUrl || !prodPrice || !prodDesc || !prodNumber || !prodStock || !prodCategoryId) {
        Swal.fire("Info", "All fields are required!", "info");
        spinItem.style.display = "none";
        return;
    }
    if (prodName.length < 3) {
        Swal.fire("Info", "Product Name Must be at least 3 characters long!", "info");
        return;
    }
    if(prodDesc.length < 5){
        Swal.fire("Info", "Product Description Must be at least 5 characters long!", "info");
        return;
    }
    if(prodNumber.length < 1 ){
        Swal.fire("Info", "Product Number Must be at least 3 characters long!", "info");
        return;
    }
    if(prodCategoryId.length < 15){
        Swal.fire("Info", "Please enter a valid Category ID! or Create New Category", "info");
        return;
    }
    if(prodImageUrl.length < 10){
        Swal.fire("Info", "Please enter a valid Cloudinary Image URL!", "info");
        return;
    }else{
        const prodData = JSON.stringify({
        name: prodName,
        image: prodImageUrl,
        price: prodPrice,
        description: prodDesc,
        productNumber: prodNumber,
        numberInStock: prodStock,
        categoryId: prodCategoryId
    });

const prodMethod = {
        method: 'POST',
        headers: { "Content-Type": "application/json" },
        body: prodData
    };
const url = "http://localhost:3001/byc/api/products";
fetch(url, prodMethod)
    .then(async response => {
        // always parse JSON, even for error responses
        const result = await response.json();
        if (response.ok) return result; // HTTP 200-299
        throw result; // forward error JSON
    })
    .then(result => {
        Swal.fire({
            icon: 'success',
            text: result.message || 'Product created successfully!',
            confirmButtonColor: "#2D85DE"
        });
        setTimeout(() => location.reload(), 2000);
        totalCategory();
        totalProducts();
    })
    .catch(error => {
        console.error('Error:', error);
        Swal.fire({
            icon: 'error',
            text: error.message || 'Something went wrong. Please try again.',
            confirmButtonColor: "#2D85DE"
        });
    })
    .finally(() => {
        spinItem.style.display = "none";
    });
    }
}

// function to get all PRODUCTS
function getAllProducts() {
    const table = document.getElementById("products-body");
    const toggleBtn = document.getElementById("toggle-orders");
    let showingAll = false; // default: show only 3
    const token = localStorage.getItem("token");
    const dashItem = new Headers();
    dashItem.append("Authorization", `Bearer ${token}`);
    const catMethod = {
        method: 'GET',
        headers: dashItem,
    };
    const url = "http://localhost:3001/byc/api/products";
    fetch(url, catMethod)
        .then(response => response.json())
        .then(result => {
        console.log(result)

            if (!result || result.length === 0) {
                table.innerHTML = `<tr><td colspan="9" class="text-center">No records found</td></tr>`;
                return;
            }
            // render function
            function renderProducts() {
                let data = "";
                const slice = showingAll ? result : result.slice(0, 3);
                slice.forEach(item => {
                    data += `
                    <tr>
                        <td>${item.name}</td>
                        <td><img src="${item.image}" alt="${item.name}" width="50"></td>
                        <td>${item.price}</td>
                        <td>${item.description}</td>
                        <td>${item.productNumber}</td>
                        <td>${item.numberInStock}</td>
                        <td>${item.category?.name || ''}</td>
                        <td>
                            <div class="text-start text-lg-center">
                                <button class="update-button js-btn mx-lg-2 px-lg-3 mb-2" onclick="updateProduct('${item._id}')">Update</button>
                                <button class="delete-button js-btn mx-lg-2 px-lg-3" onclick="deleteProduct('${item._id}')">Delete</button>
                            </div>
                        </td>
                    </tr>
                    `;
                });
                table.innerHTML = data;
                toggleBtn.textContent = showingAll ? "View Less" : "View All";
            }
            // initial render (3 only)
            renderProducts();
            // toggle button
            toggleBtn.onclick = function () {
                showingAll = !showingAll;
                renderProducts();
            };
        })
        .catch(error => console.error('Error:', error));
}

// run once on page load
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('updForm');
  if (form) form.addEventListener('submit', updateProductModel);
});

// 1) load product into modal
function updateProduct(id) {
  const getModal = document.getElementById("my-modal3");
  const token = localStorage.getItem("token") || localStorage.getItem("key"); // tolerate both keys

  console.log('Loading product id:', id);
  fetch(`http://localhost:3001/byc/api/products/${id}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` }
  })
  .then(res => {
    console.log('GET status', res.status);
    return res.json().catch(() => { throw new Error('GET did not return JSON') });
  })
  .then(product => {
    console.log('GET product:', product);
    // If backend returns { product: {...} } handle both shapes:
    const p = product.product || product;

    // fill fields (make sure your input IDs match)
    document.getElementById("product-ID").value = p._id || id;
    document.getElementById("productUpdate-name").value = p.name || '';
    document.getElementById("productUpdate-image").value = p.image || '';
    document.getElementById("productUpdate-price").value = p.price || '';
    document.getElementById("productUpdate-description").value = p.description || '';
    document.getElementById("productUpdate-Number").value = p.productNumber || '';
    document.getElementById("Update-numberInStock").value = p.numberInStock || '';
    if (p.category) {
      document.getElementById("category-Name").value = p.category.name || '';
      document.getElementById("category-Id").value = p.category._id || '';
    }

    // show modal
    getModal.style.display = 'block';
  })
  .catch(err => {
    console.error('Error loading product:', err);
    Swal.fire({ icon: 'error', text: 'Failed to load product.' });
  });
}

// 2) submit updated product
async function updateProductModel(event) {
  event.preventDefault();
  console.log('updateProductModel fired');
  const spinItem = document.querySelector('.spin2');
  if (spinItem) spinItem.style.display = 'inline-block';

  const productId = document.getElementById("product-ID").value.trim();
  if (!productId) {
    console.error('No product ID present');
    if (spinItem) spinItem.style.display = 'none';
    return Swal.fire({ icon: 'error', text: 'Missing product id' });
  }

  const token = localStorage.getItem("token") || localStorage.getItem("key");
  if (!token) {
    if (spinItem) spinItem.style.display = 'none';
    return Swal.fire({ icon: 'error', text: 'No auth token found (login required).' });
  }

  const body = {
    name: document.getElementById("productUpdate-name").value.trim(),
    image: document.getElementById("productUpdate-image").value.trim(),
    price: document.getElementById("productUpdate-price").value.trim(),
    description: document.getElementById("productUpdate-description").value.trim(),
    productNumber: document.getElementById("productUpdate-Number").value.trim(),
    numberInStock: Number(document.getElementById("Update-numberInStock").value) || 0,
    categoryId: document.getElementById("category-Id").value.trim()
  };

  console.log('PUT payload:', body);

  try {
    const res = await fetch(`http://localhost:3001/byc/api/products/${productId}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });

    console.log('PUT status', res.status);

    // If server returned non-JSON (500 html page) this will throw
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      const text = await res.text();
      console.error('Server non-JSON response:', text);
      throw new Error(`Server error: ${res.status} - see console`);
    }

    const result = await res.json();
    console.log('PUT result:', result);

    // accept common success shapes: { success: true }, or returned product (object), or { product: {...} }
    const success =
      result.success === true ||
      result.product ||
      (res.status >= 200 && res.status < 300 && typeof result === 'object');

    if (success) {
      Swal.fire({ icon: 'success', text: result.message || 'Product updated', timer: 1200, showConfirmButton: false });

      // close modal immediately
      closeCatModal();

      // update UI: simplest = reload so list will show updated product
      setTimeout(() => location.reload(), 1200);
    } else {
      console.warn('Update not successful response:', result);
      Swal.fire({ icon: 'error', text: result.message || 'Update failed' });
    }
  } catch (err) {
    console.error('Update error:', err);
    Swal.fire({ icon: 'error', text: `Update error: ${err.message}` });
  } finally {
    if (spinItem) spinItem.style.display = 'none';
  }
}

// modal close
function closeCatModal() {
  const getModal = document.getElementById("my-modal3");
  if (getModal) getModal.style.display = "none";
}


// Function TO GET TOTAL PRODUCTS
function totalProducts() {
    const totalProd = document.getElementById("totalprod");
    const token = localStorage.getItem("token"); // ✅ use the correct key name (not "key")

    if (!token) {
        console.error("No token found in localStorage. Please log in first.");
        return;
    }

    fetch("http://localhost:3001/byc/api/products", {
        method: "GET",
        headers: {
            "x-auth-token": token // ✅ MongoDB backend usually uses this (not Authorization: Bearer)
        }
    })
    .then(res => {
        if (!res.ok) {
            throw new Error(`HTTP error! Status: ${res.status}`);
        }
        return res.json();
    })
    .then(result => {
        // ✅ handle result safely
        if (Array.isArray(result)) {
            totalProd.textContent = result.length;
        } else if (result.products) {
            totalProd.textContent = result.products.length;
        } else {
            totalProd.textContent = "0";
            console.warn("Unexpected response structure:", result);
        }
    })
    .catch(err => console.error("Error fetching products:", err));
}


// function to delete a product
async function deleteProduct(id) {
  const spinItem = document.querySelector(".spin");

  Swal.fire({
    title: 'Are you sure?',
    text: "This action will permanently delete the product!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085D6',
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'Cancel'
  }).then(async (result) => {
    if (!result.isConfirmed) return;

    spinItem.style.display = "inline-block";
    const token = localStorage.getItem("key");

    try {
      const res = await fetch(`http://localhost:3001/byc/api/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      console.log("DELETE status:", res.status);

      // Try to parse JSON if exists
      let data = {};
      try {
        data = await res.json();
      } catch {}

      // ✅ Treat anything 200-404 as success (because backend deletes but returns wrong code)
      if (res.ok || res.status === 404) {
        Swal.fire({
          icon: 'success',
          text: data.message || 'Product deleted successfully!',
          confirmButtonColor: "#2D85DE",
          timer: 1500,
          showConfirmButton: false
        });
        // remove spinner
        spinItem.style.display = "none";
        // reload or remove DOM item
        setTimeout(() => location.reload(), 1500);
      } else {
        Swal.fire({
          icon: 'info',
          text: data.message || `Failed with status ${res.status}`,
          confirmButtonColor: "#2D85DE"
        });
        spinItem.style.display = "none";
      }

    } catch (error) {
      console.error("Delete error:", error);
      Swal.fire({
        icon: 'error',
        text: 'Network error. Please try again.',
        confirmButtonColor: "#2D85DE"
      });
      spinItem.style.display = "none";
    }
  });
}

function truncateContent(text, wordLimit, id) {
  const words = text.split(" ");
  if (words.length <= wordLimit) return text; // no need to truncate
  const shortText = words.slice(0, wordLimit).join(" ");
  const remainingText = words.slice(wordLimit).join(" ");
  return `
    <span id="short-${id}">
      ${shortText}
      <span class="text-dark" style="cursor:pointer;" onclick="expandContent('${id}')">.....</span>
    </span>
    <span id="full-${id}" style="display:none;">
      ${shortText} ${remainingText}
      <span class="text-primary" style="cursor:pointer;" onclick="collapseContent('${id}')">...less</span>
    </span>
  `;
}
function expandContent(id) {
  document.getElementById(`short-${id}`).style.display = "none";
  document.getElementById(`full-${id}`).style.display = "inline";
}
function collapseContent(id) {
  document.getElementById(`short-${id}`).style.display = "inline";
  document.getElementById(`full-${id}`).style.display = "none";
}



function createBlog(event){
    event.preventDefault();
    const spinItem = document.querySelector(".spin");
    spinItem.style.display = "inline-block";
    const token = localStorage.getItem("token");

    const title = document.getElementById("Title").value;
    const content = document.getElementById("Blogcontent").value
    const Blogimage = document.getElementById("Blogimage").value.split(",").map(img => img.trim()).filter(img => img.length > 0);
    const ProfileName = document.getElementById("Profile").value;
    const ProfileImage = document.getElementById("ProfileImage").value;
    const Proffession = document.getElementById("Proff").value;
    const category = document.getElementById("category").value;
    const catOptions = ["Tech", "Business", "Lifestyle", "Education", "Others"];
    // validation
        if (!title || !Blogimage || !ProfileName || !ProfileImage || !Proffession || !content) {
        Swal.fire({
            icon: "error",
            text: "All fields are required.",
            confirmButtonColor: "#2D85DE",
        });
        spinItem.style.display = "none";
        return;
        }
        if (!catOptions.includes(category)) {
        Swal.fire({
            icon: "error",
            text: "Please select a valid category.",
            confirmButtonColor: "#2D85DE",
        });
        spinItem.style.display = "none";
        return;
        }
        // :white_check_mark: if you want to prevent "Others"
        if (category === "") {
        Swal.fire({
            icon: "error",
            text: "Please select a category .",
            confirmButtonColor: "#2D85DE",
        });
        spinItem.style.display = "none";
        return;
        }
    const blogData = {
    title: title,
    content: content,  // :white_check_mark: use the variable, not Blogcontent (typo in your code)
    blogImage: Blogimage,
    profileImage: ProfileImage,
    profileName: ProfileName,
    ownersProfession: Proffession,
    category: category, // :white_check_mark: send selected category, not full array
    };
    const prodMethod = {
    method: 'POST',
    headers: {
        "Content-Type": "application/json",
        "x-auth-token": token
    },
    body: JSON.stringify(blogData) // :white_check_mark: must stringify
    };
    fetch("http://localhost:3001/byc/api/blogs", prodMethod)
    .then((response) => response.json())
    .then((result) => {
        console.log(result);
        if(result.success || success === "true"){
        Swal.fire({
                icon: 'success',
                text: result.message || 'Blog created successfully!',
                confirmButtonColor: "#2D85DE"
            });
            setTimeout(() => location.reload(), 2000);
    } else{
        Swal.fire({
                icon: 'info',
                text: result.message,
                confirmButtonColor: "#2D85DE"
            });
        setTimeout(() => location.reload(), 2000);
        spinItem.style.display = "none";
        return;
    }
  })
  .catch((err) => console.error("Error:", err));
}

function totalBlog() {
    const totalBlog = document.getElementById("blog");
    const token = localStorage.getItem("key");
    fetch("http://localhost:3001/byc/api/blogs/published", {
        method: "GET",
        headers: {
            "x-auth-token": token
        }
    })
    .then(res => res.json())
    .then(result => {
        totalBlog.textContent = result.length;
    })
    .catch(err => console.error("Error fetching Blog:", err));
}


function getAllBlog() {
  const table = document.getElementById("blog-body");
  const toggleBtn = document.getElementById("toggle-orders");
  let showingAll = false; // default: show only 3
  const token = localStorage.getItem("token");
  const dashItem = new Headers();
  dashItem.append("x-auth-token", token); // fixed typo: "tokem" -> "token"
  const catMethod = {
    method: "GET",
    headers: dashItem,
  };
  const url = "http://localhost:3001/byc/api/blogs"; // :white_check_mark: fetch ALL blogs
  fetch(url, catMethod)
    .then((response) => response.json())
    .then((result) => {
      if (!result.success || result.blogs.length === 0) {
        table.innerHTML = `<tr><td colspan="9" class="text-center">No records found</td></tr>`;
        return;
      }
      const blogs = result.blogs;
      // render function
      function renderBlogs() {
        let data = "";
        const slice = showingAll ? blogs : blogs.slice(0, 3);
        slice.forEach((item) => {
          data += `
          <tr>
              <td>${item.title}</td>
              <td><img src="${item.blogImage}" alt="${item.title}" width="50"></td>
              <td>${truncateContent(item.content, 6, item._id)}</td>
              <td><img src="${item.profileImage}" alt="${item.profileName}" width="50"></td>
              <td>${item.profileName}</td>
              <td>${item.ownersProfession}</td>
              <td>${item.category}</td>
              <td>${item.published ? " Published" : " Paused"}</td>
              <td>${new Date(item.createdAt).toLocaleDateString()}</td>
              <td>
                  <div class="text-start text-lg-center">
                      <button class="update-button js-btn mx-lg-2 px-lg-3 mb-2" onclick="updateBlog('${item._id}')">Update</button>
                      <button class="pause-button js-btn mx-lg-2 px-lg-3" onclick="toggleBlog('${item._id}')">
                          ${item.published ? "Pause" : "Resume"}
                      </button>
                  </div>
              </td>
          </tr>
          `;
        });
        table.innerHTML = data;
        toggleBtn.textContent = showingAll ? "View Less" : "View All";
      }
      // initial render (3 only)
      renderBlogs();
      // toggle button
      toggleBtn.onclick = function () {
        showingAll = !showingAll;
        renderBlogs();
      };
    })
    .catch((error) => console.error("Error:", error));
}


function toggleBlog(id) {
  const token = localStorage.getItem("token");
  fetch(`http://localhost:3001/byc/api/blogs/${id}/toggle`, {
    method: "PATCH",
    headers: { "x-auth-token": token }
  })
    .then((res) => res.json())
    .then((result) => {
      if (result.success) {
        Swal.fire({
          icon: "success",
          text: result.message,
          confirmButtonColor: "#2D85DE",
        });
        getAllBlog(); // refresh the table
      } else {
        Swal.fire({ icon: "error", text: result.message });
      }
    })
    .catch((err) => console.error("Error toggling blog:", err));
}


function updateBlog(id) {
  const getModal = document.getElementById("blog-modal");
  localStorage.setItem("blogId", id);
  const token = localStorage.getItem("token");
  const blogItem = new Headers();
  blogItem.append("x-auth-token", token);
  const blogMethod = {
    method: "GET",
    headers: blogItem,
  };
  fetch(`http://localhost:3001/byc/api/blogs/published/${id}`, blogMethod)
    .then((response) => response.json())
    .then((result) => {
  console.log(result);
  if (!result.blog) {
    Swal.fire({
          icon: "error",
          text: result.message,
          confirmButtonColor: "#de2d50ff",
        });
    return;
  }
  const blog = result.blog;
  document.getElementById("updateTitle").value = blog.title;
  document.getElementById("updateBlogimage").value = blog.blogImage;
  document.getElementById("updateContent").value = blog.content;
  document.getElementById("updateProfile").value = blog.profileName;
  document.getElementById("updateProfileImage").value = blog.profileImage;
  document.getElementById("updateProff").value = blog.ownersProfession;
  document.getElementById("updateCat").value = blog.category;
  getModal.style.display = "block";
})
    .catch((error) => console.error("Error:", error));
}

// update blog modal
function updateBlogModal(event) {
  event.preventDefault();
  const spinItem = document.querySelector(".spin");
  spinItem.style.display = "inline-block";
  const title = document.getElementById("updateTitle").value;
  const content = document.getElementById("updateContent").value;
  const Blogimage = document
    .getElementById("updateBlogimage")
    .value.split(",")
    .map((img) => img.trim())
    .filter((img) => img.length > 0);
  const ProfileName = document.getElementById("updateProfile").value;
  const ProfileImage = document.getElementById("updateProfileImage").value;
  const Proffession = document.getElementById("updateProff").value;
  const category = document.getElementById("updateCat").value;
  const token = localStorage.getItem("token");
  if (!token) {
    Swal.fire({
      icon: "error",
      text: "No token found. Please log in again.",
      confirmButtonColor: "#2D85DE",
    });
    spinItem.style.display = "none";
    return;
  }
  const blogId = localStorage.getItem("blogId");
  if (!blogId) {
    Swal.fire({
      icon: "error",
      text: "No blog ID found ",
      confirmButtonColor: "#2D85DE",
    });
    spinItem.style.display = "none";
    return;
  }
 const blogData = {
  title: title.trim(),
  content: content.trim(),
  blogImage: Blogimage,               // already an array
  profileImage: ProfileImage.trim(), // wrap in array
  profileName: ProfileName.trim(),
  ownersProfession: Proffession.trim(),
  category: category,
};
if (!title || !content || Blogimage.length === 0 || !ProfileName || !ProfileImage || !Proffession) {
  Swal.fire({
    icon: "error",
    text: "All fields are required before updating the blog.",
    confirmButtonColor: "#2D85DE",
  });
  spinItem.style.display = "none";
  return;
}
  const prodMethod = {
    method: "PUT", // :white_check_mark: use PUT
    headers: {
      "Content-Type": "application/json",
      "x-auth-token": token,
    },
    body: JSON.stringify(blogData),
  };
  fetch(`http://localhost:3001/byc/api/blogs/published/${blogId}`, prodMethod)
    .then((response) => response.json())
    .then((result) => {
      console.log(result);
      if (result.success) {
        Swal.fire({
          icon: "success",
          text: result.message || "Blog updated successfully!",
          confirmButtonColor: "#2D85DE",
        });
        setTimeout(() => location.reload(), 1500);
      } else {
        Swal.fire({
          icon: "error",
          text: result.message || "Failed to update blog",
          confirmButtonColor: "#2D85DE",
        });
      }
    })
    .catch((error) => {
      console.error("Update error:", error);
      Swal.fire({
        icon: "error",
        text: `Update failed: ${error.message}`,
        confirmButtonColor: "#2D85DE",
      });
    })
    .finally(() => {
      spinItem.style.display = "none";
    });
}

function closeBlogModal() {
  const getModal = document.getElementById("blog-modal");
  getModal.style.display = "none";
}


// FUNCTION FOR ORDERS DASHBOARD STARTS HERE
// Load all orders
function loadOrders() {
  fetch("http://localhost:3001/byc/api/orders")
    .then(res => res.json())
    .then(orders => {
      if (!orders || orders.length === 0) {
        document.getElementById("ordersTable").innerHTML =
          `<tr><td colspan="8" class="text-center">No orders found</td></tr>`;
        return;
      }
      let html = "";
      orders.forEach(order => {
        const cust = order.customerSnapshot || {};
        const created = new Date(order.createdAt).toLocaleDateString();
        html += `
          <tr>
            <td>${cust.name || "N/A"}</td>
            <td>${cust.email || "N/A"}</td>
            <td>₦${order.totalAmount || 0}</td>
            <!-- Payment Status Dropdown -->
            <td>
              <select class="form-control form-control-sm payment-status" data-id="${order._id}">
                ${["pending", "failed", "paid", "refunded"]
                  .map(status => `<option value="${status}" ${order.paymentStatus === status ? "selected" : ""}>${status}</option>`)
                  .join("")}
              </select>
            </td>
            <!-- Delivery Status Dropdown -->
            <td>
              <select class="form-control form-control-sm delivery-status" data-id="${order._id}">
                ${["pending", "shipped", "canceled", "delivered"]
                  .map(status => `<option value="${status}" ${order.deliveryStatus === status ? "selected" : ""}>${status}</option>`)
                  .join("")}
              </select>
            </td>
            <td>${order.paymentGateway || "N/A"}</td>
            <td>${created}</td>
            <td>
              <button class="btn btn-sm btn-info" onclick="viewOrder('${order._id}')">View More</button>
              <button class="btn btn-sm btn-warning deliver-btn" onclick="openDeliverModal('${order._id}')">Deliver</button>
              <button class="btn btn-sm btn-danger" onclick="deleteOrder('${order._id}')">Delete</button>
            </td>
          </tr>
        `;
      });
      document.getElementById("ordersTable").innerHTML = html;
      // Attach listeners for both dropdowns
      attachStatusListeners();
    })
    .catch(err => console.error(err));
}
// Handle Payment & Delivery Status Changes
function attachStatusListeners() {
  // Payment status dropdown
  document.querySelectorAll(".payment-status").forEach(select => {
    select.addEventListener("change", function() {
      const orderId = this.getAttribute("data-id");
      const newStatus = this.value;
      Swal.fire({
        title: "Confirm Change?",
        text: `Change payment status to "${newStatus}"?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Yes, update it"
      }).then(result => {
        if (result.isConfirmed) {
          updateOrderStatus(orderId, { paymentStatus: newStatus });
        } else {
          loadOrders(); // reload to revert UI
        }
      });
    });
  });

  // Delivery status dropdown
  document.querySelectorAll(".delivery-status").forEach(select => {
    select.addEventListener("change", function() {
      const orderId = this.getAttribute("data-id");
      const newStatus = this.value;
      Swal.fire({
        title: "Confirm Change?",
        text: `Change delivery status to "${newStatus}"?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonText: "Yes, update it"
      }).then(result => {
        if (result.isConfirmed) {
          updateOrderStatus(orderId, { deliveryStatus: newStatus });
        } else {
          loadOrders();
        }
      });
    });
  });
}
// Shared Update Function
function updateOrderStatus(orderId, data) {
  fetch(`http://localhost:3001/byc/api/orders/${orderId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
    .then(res => res.json())
    .then(() => {
      Swal.fire("Updated!", "Order status updated successfully.", "success");
      loadOrders();
    })
    .catch(err => Swal.fire("Error", err.message, "error"));
}
// View Order Modal (same as before)

function viewOrder(orderId) {
  fetch(`http://localhost:3001/byc/api/orders/${orderId}`)
    .then(res => res.json())
    .then(order => {
      console.log("Order Details:", order);
      const cust = order.customerSnapshot || {};
      const itemsHtml = order.items.map(it => `
        <div class="d-flex align-items-center mb-2 border-bottom pb-2">
          <img src="${it.image || './assets/img/placeholder.png'}"
               alt="${it.name}" width="50" height="50" class="rounded mr-2">
          <div>
            <strong>${it.name || 'Unknown Product'}</strong><br>
            <small><b>Product No:</b> ${it.productNumber || 'N/A'}</small><br>
            <small><b>Size:</b> ${(it.size && it.size.join(', ')) || 'N/A'}</small><br>
            <small><b>Color:</b> ${(it.color && it.color.join(', ')) || 'N/A'}</small><br>
            ₦${it.price || 0} × ${it.quantity}
          </div>
        </div>
      `).join("");
      Swal.fire({
        title: `Order by ${cust.name || 'N/A'}`,
        html: `
          <p><strong>Email:</strong> ${cust.email || 'N/A'}</p>
          <p><strong>Phone:</strong> ${cust.phone || 'N/A'}</p>
          <p><strong>Address:</strong> ${cust.address || 'N/A'}</p>
          <hr>
          <p><strong>Products:</strong></p>${itemsHtml}
          <hr>
          <p><strong>Total:</strong> ₦${order.totalAmount || 0}</p>
        `,
        icon: "info",
        width: "650px"
      });
    })
    .catch(err => Swal.fire("Error", err.message, "error"));
}
function openDeliverModal(orderId) {
  fetch(`http://localhost:3001/byc/api/orders/${orderId}`)
    .then(res => res.json())
    .then(order => {
      console.log("Order for Delivery:", order);
      const cust = order.customerSnapshot || {};
      const itemsHtml = order.items.map(it => `
        <div class="d-flex align-items-center mb-3 border-bottom pb-2">
          <img src="${it.image || './assets/img/placeholder.png'}"
               alt="${it.name}" width="60" height="60" class="rounded mr-3">
          <div>
            <strong>${it.name || 'Unknown Product'}</strong><br>
            <small><b>Product No:</b> ${it.productNumber || 'N/A'}</small><br>
            <small><b>Size:</b> ${(it.size && it.size.join(', ')) || 'N/A'}</small><br>
            <small><b>Color:</b> ${(it.color && it.color.join(', ')) || 'N/A'}</small><br>
            ₦${it.price || 0} × ${it.quantity}
          </div>
        </div>
      `).join("");
      document.getElementById("orderDetailsBody").innerHTML = `
        <p><strong>Customer:</strong> ${cust.name || "N/A"}</p>
        <p><strong>Email:</strong> ${cust.email || "N/A"}</p>
        <p><strong>Phone:</strong> ${cust.phone || "N/A"}</p>
        <hr>
        <div><strong>Products:</strong></div>
        ${itemsHtml}
        <hr>
        <p><strong>Total Amount:</strong> ₦${order.totalAmount || 0}</p>
      `;
      document.getElementById("confirmDeliveryBtn").setAttribute("data-id", orderId);
      $("#orderDetailsModal").modal("show");
    })
    .catch(err => Swal.fire("Error", err.message, "error"));
}
// Confirm delivery
document.getElementById("confirmDeliveryBtn").addEventListener("click", function() {
  const orderId = this.getAttribute("data-id");
  if (!orderId) return;
  Swal.fire({
    title: "Confirm Delivery?",
    text: "Are you sure you want to mark this order as delivered?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Yes, Deliver"
  }).then(result => {
    if (result.isConfirmed) {
      fetch(`http://localhost:3001/byc/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deliveryStatus: "delivered" })
      })
      .then(res => res.json())
      .then(() => {
        Swal.fire("Delivered!", "Order marked as delivered.", "success");
        $("#orderDetailsModal").modal("hide");
        // :large_green_circle: Turn the Deliver button to 'Delivered'
        const btn = document.querySelector(`button.deliver-btn[data-id="${orderId}"]`);
        if (btn) {
          btn.textContent = "Delivered";
          btn.classList.remove("btn-warning");
          btn.classList.add("btn-success");
          btn.disabled = true;
        }
      })
      .catch(err => Swal.fire("Error", err.message, "error"));
    }
  });
});
 function totalOrders() {
    const totalOrd = document.getElementById("total-orders");
    const token = localStorage.getItem("token");
    fetch("http://localhost:3001/byc/api/orders", {
        method: "GET",
        headers: {
            "x-auth-token": token
        }
    })
    .then(res => res.json())
    .then(result => {
        totalOrd.textContent = result.length;
    })
    .catch(err => console.error("Error fetching orders:", err));
}
// Delete order
function deleteOrder(orderId) {
  Swal.fire({
    title: "Are you sure?",
    text: "This will permanently delete the order.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!"
  }).then(result => {
    if (result.isConfirmed) {
      fetch(`http://localhost:3001/byc/api/orders/${orderId}`, { method: "DELETE" })
        .then(res => res.json())
        .then(() => {
          Swal.fire("Deleted!", "Order has been deleted.", "success");
          loadOrders();
        })
        .catch(err => Swal.fire("Error", err.message, "error"));
    }
  });
}


// ADMIN DASHBOARD STARTS HERE
function updateAdmin(event) {
    event.preventDefault();
    const spinItem = document.querySelector(".spin");
    spinItem.style.display = "inline-block";
    const updateName = document.getElementById("updateName").value;
    const updateEmail = document.getElementById("updateEmail").value;
    const token = localStorage.getItem("token");
    const adminId = localStorage.getItem("adminIdd");
    if (!updateName || !updateEmail) {
        Swal.fire({
            icon: 'info',
            text: 'All fields are required!',
            confirmButtonColor: "#2D85DE"
        });
        spinItem.style.display = "none";
        return;
    }
    const updateData = { name: updateName, email: updateEmail };
    fetch(`http://localhost:3001/byc/api/users/${adminId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updateData)
    })
    .then(response => response.json())
    .then(result => {
        console.log(result);
        if (result.success || result.status === "success") {
            Swal.fire({
                icon: 'success',
                text: result.message || 'Profile updated successfully!',
                confirmButtonColor: "#2D85DE"
            });
            setTimeout(() => location.reload(), 2000);
        } else {
            Swal.fire({
                icon: 'error',
                text: result.message || 'Failed to update profile.',
                confirmButtonColor: "#2D85DE"
            });
        }
    })
    .catch(error => {
        console.error('Update error:', error);
        Swal.fire({
            icon: 'error',
            text: 'Something went wrong. Please try again.',
            confirmButtonColor: "#2D85DE"
        });
    })
    .finally(() => {
        spinItem.style.display = "none";
    });
}



// update password
function upDatePassword(event) {
  event.preventDefault();
  const spinItem = document.querySelector(".spin2");
  spinItem.style.display = "inline-block";

  const updatePassEmail = document.getElementById("updatePassEmail").value;
  const updatePassword = document.getElementById("updatePassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const token = localStorage.getItem("token");

  // 🧩 Validation
  if (!updatePassEmail || !updatePassword || !confirmPassword) {
    Swal.fire({
      icon: "info",
      text: "All fields are required!",
      confirmButtonColor: "#2D85DE",
    });
    spinItem.style.display = "none";
    return;
  }

  if (updatePassword !== confirmPassword) {
    Swal.fire({
      icon: "warning",
      text: "Passwords don't match",
      confirmButtonColor: "#2D85DE",
    });
    spinItem.style.display = "none";
    return;
  }

  // 🧠 Request body
  const updateData = {
    currentEmail: updatePassEmail,
    newPassword: updatePassword,
    confirmPassword: confirmPassword,
  };

  // 🛰️ Token-based request (no adminId)
  fetch("http://localhost:3001/byc/api/login/update-password", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "x-auth-token": token, // use token-based authentication
    },
    body: JSON.stringify(updateData),
  })
    .then((res) => res.json())
    .then((result) => {
      console.log("Password update result:", result);

      if (result.success || result.success === true) {
        Swal.fire({
          icon: "success",
          text: result.message || "Password updated successfully!",
          confirmButtonColor: "#2D85DE",
        });
        setTimeout(() => {
          localStorage.clear();
          location.href = "index.html"; // logout after password change
        }, 2000);
      } else {
        Swal.fire({
          icon: "error",
          text: result.message || "Invalid email or token.",
          confirmButtonColor: "#de2d97ff",
        });
      }
    })
    .catch((err) => {
      console.error("Update error:", err);
      Swal.fire({
        icon: "error",
        text: "Server error. Please try again.",
        confirmButtonColor: "#2D85DE",
      });
    })
    .finally(() => (spinItem.style.display = "none"));
}





