class Content < ApplicationRecord
  validates :title, presence: true
  validates :description, presence: true
end