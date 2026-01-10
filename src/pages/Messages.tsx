import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Send, Search, MoreVertical, Phone, Video, Paperclip } from 'lucide-react';

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState('1');
  const [newMessage, setNewMessage] = useState('');

  const conversations = [
    {
      id: '1',
      name: 'Green Garden Restaurant',
      lastMessage: 'The vegetables are ready for pickup',
      time: '2 min ago',
      unread: 2,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      online: true,
      type: 'donor'
    },
    {
      id: '2',
      name: 'Hope Shelter',
      lastMessage: 'Thank you for the delivery!',
      time: '15 min ago',
      unread: 0,
      avatar: 'https://placehold.co/40x40',
      online: false,
      type: 'receiver'
    },
    {
      id: '3',
      name: 'Volunteer Mike',
      lastMessage: 'On my way to pickup location',
      time: '1 hour ago',
      unread: 1,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      online: true,
      type: 'volunteer'
    },
    {
      id: '4',
      name: 'Sweet Dreams Bakery',
      lastMessage: 'Items will be ready by 6 PM',
      time: '2 hours ago',
      unread: 0,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
      online: false,
      type: 'donor'
    }
  ];

  const messages = {
    '1': [
      {
        id: '1',
        sender: 'Green Garden Restaurant',
        content: 'Hi! We have fresh vegetables and fruits ready for pickup.',
        time: '3:45 PM',
        isOwn: false
      },
      {
        id: '2',
        sender: 'You',
        content: 'Great! What time would be best for pickup?',
        time: '3:46 PM',
        isOwn: true
      },
      {
        id: '3',
        sender: 'Green Garden Restaurant',
        content: 'Anytime between 5-6 PM would work perfectly.',
        time: '3:47 PM',
        isOwn: false
      },
      {
        id: '4',
        sender: 'Green Garden Restaurant',
        content: 'The vegetables are ready for pickup',
        time: '4:15 PM',
        isOwn: false
      }
    ],
    '2': [
      {
        id: '1',
        sender: 'Hope Shelter',
        content: 'We received the food delivery. Thank you so much!',
        time: '2:30 PM',
        isOwn: false
      },
      {
        id: '2',
        sender: 'You',
        content: 'You\'re welcome! Happy to help the community.',
        time: '2:32 PM',
        isOwn: true
      }
    ]
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'donor':
        return 'bg-green-100 text-green-800';
      case 'receiver':
        return 'bg-blue-100 text-blue-800';
      case 'volunteer':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const selectedConversation = conversations.find(conv => conv.id === selectedChat);
  const chatMessages = messages[selectedChat as keyof typeof messages] || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden" style={{ height: '600px' }}>
            <div className="flex h-full">
              {/* Conversations Sidebar */}
              <div className="w-1/3 border-r border-gray-200 flex flex-col">
                {/* Search Header */}
                <div className="p-4 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-900 mb-3">Messages</h2>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search conversations..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Conversations List */}
                <div className="flex-1 overflow-y-auto">
                  {conversations.map((conversation) => (
                    <div
                      key={conversation.id}
                      onClick={() => setSelectedChat(conversation.id)}
                      className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                        selectedChat === conversation.id ? 'bg-green-50 border-green-200' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <img
                            src={conversation.avatar}
                            alt={conversation.name}
                            className="w-10 h-10 rounded-full"
                          />
                          {conversation.online && (
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {conversation.name}
                            </p>
                            <div className="flex items-center space-x-2">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(conversation.type)}`}>
                                {conversation.type}
                              </span>
                              {conversation.unread > 0 && (
                                <span className="bg-green-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                  {conversation.unread}
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-500 truncate">{conversation.lastMessage}</p>
                            <p className="text-xs text-gray-400">{conversation.time}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat Area */}
              <div className="flex-1 flex flex-col">
                {selectedConversation ? (
                  <>
                    {/* Chat Header */}
                    <div className="p-4 border-b border-gray-200 bg-white">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <img
                            src={selectedConversation.avatar}
                            alt={selectedConversation.name}
                            className="w-10 h-10 rounded-full"
                          />
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">
                              {selectedConversation.name}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {selectedConversation.online ? 'Online' : 'Last seen 2 hours ago'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                            <Phone className="h-5 w-5" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                            <Video className="h-5 w-5" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                            <MoreVertical className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                      {chatMessages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.isOwn ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                              message.isOwn
                                ? 'bg-green-500 text-white'
                                : 'bg-gray-200 text-gray-900'
                            }`}
                          >
                            <p className="text-sm">{message.content}</p>
                            <p className={`text-xs mt-1 ${
                              message.isOwn ? 'text-green-100' : 'text-gray-500'
                            }`}>
                              {message.time}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Message Input */}
                    <div className="p-4 border-t border-gray-200 bg-white">
                      <div className="flex items-center space-x-3">
                        <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
                          <Paperclip className="h-5 w-5" />
                        </button>
                        <div className="flex-1">
                          <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                            placeholder="Type a message..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          />
                        </div>
                        <button
                          onClick={handleSendMessage}
                          className="p-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors"
                        >
                          <Send className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-gray-400 mb-4">
                        <Send className="h-12 w-12 mx-auto" />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                      <p className="text-gray-600">
                        Choose a conversation from the sidebar to start messaging.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Messages;