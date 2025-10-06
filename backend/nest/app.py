from flask import Flask, jsonify
from pymongo import MongoClient
from flask_cors import CORS  # For handling CORS

app = Flask(__name__)

# Enable CORS
CORS(app)

# MongoDB setup
client = MongoClient('mongodb://localhost:27017/')  
db = client['nestRegister']
collection = db['users']

@app.route('/auth/getUser', methods=['GET'])
def get_user():
    user_data = collection.find({})  # Fetch all users
    users_list = list(user_data)  # Convert the cursor to a list

    if users_list:
        # Convert MongoDB ObjectId to string for JSON serialization
        for user in users_list:
            user['_id'] = str(user['_id'])
        return jsonify(users_list), 200
    else:
        return jsonify({'message': 'No users found'}), 404

if __name__ == '__main__':
    app.run(debug=True, port=3002)
