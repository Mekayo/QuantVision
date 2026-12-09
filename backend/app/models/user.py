from pydantic import BaseModel, EmailStr, Field, BeforeValidator, ConfigDict
from typing import Optional, List, Annotated, Any
from datetime import datetime
from bson import ObjectId

# Pydantic v2 way to handle MongoDB ObjectId
PyObjectId = Annotated[str, BeforeValidator(str)]

class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None
    is_active: bool = True

class UserCreate(UserBase):
    password: str

class UserInDB(UserBase):
    id: Optional[PyObjectId] = Field(default=None, alias="_id")
    hashed_password: str
    created_at: datetime = Field(default_factory=datetime.now)
    watchlist: List[str] = []
    
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
    )

class UserResponse(UserBase):
    # Mapping _id from MongoDB to id in the response
    id: Optional[PyObjectId] = Field(default=None, alias="_id")
    watchlist: List[str] = []
    
    model_config = ConfigDict(
        populate_by_name=True,
        from_attributes=True,
    )
