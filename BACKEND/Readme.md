## To run the django server run the commands are :

- cd backend
- python -m venv myenv
- myenv/Scripts/activate
- pip install -r requirements.txt
- python manage.py runserver

---

**If any changes then use**

- python manage.py migrate

**To upload images to cloudinary**

- http://url:8000/api/upload-all/

**To upload favourite places to db**

- http://url:8000/api/favorite-places/