## To run the django server run the commands are :

- python -m venv myenv
- myenv/Scripts/activate
- cd backend
- pip install -r requirements.txt
- python manage.py runserver

---

**If any changes then use**

- python manage.py migrate

**To upload images to cloudinary**

- http://localhost:8000/api/upload-all/